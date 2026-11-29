import { NextRequest, NextResponse } from 'next/server';
import { writeFile, mkdir, readdir, stat, unlink } from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import { v2 as cloudinary } from 'cloudinary';

const ADMIN_SECRET = process.env.ADMIN_SECRET_KEY || 'Mohanraj@Legacy2026';

function getCloudinaryConfig(): boolean {
  const cloudName = (
    process.env.CLOUDINARY_CLOUD_NAME ||
    process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ||
    'anmcygop'
  ).replace(/^["']|["']$/g, '').trim();

  const apiKey = (process.env.CLOUDINARY_API_KEY || '').replace(/^["']|["']$/g, '').trim();
  const apiSecret = (process.env.CLOUDINARY_API_SECRET || '').replace(/^["']|["']$/g, '').trim();

  if (cloudName && apiKey && apiSecret) {
    cloudinary.config({
      cloud_name: cloudName,
      api_key: apiKey,
      api_secret: apiSecret,
      secure: true,
    });
    return true;
  }
  return false;
}

function verifyAdmin(request: NextRequest): boolean {
  const cookieToken = request.cookies.get('mohanraj_admin_token')?.value;
  const authHeader = request.headers.get('authorization')?.replace('Bearer ', '');
  const token = cookieToken || authHeader;

  if (!token) return false;

  const dateKey = new Date().toISOString().slice(0, 10);
  const hash = crypto.createHmac('sha256', ADMIN_SECRET);
  hash.update(`admin-session-${ADMIN_SECRET}-${dateKey}`);
  const expectedToken = hash.digest('hex');

  return token === expectedToken;
}

export async function POST(request: NextRequest) {
  // 1. Strict Server-Side Authentication Guard
  if (!verifyAdmin(request)) {
    return NextResponse.json(
      { error: 'Access forbidden: Unauthorized admin request.' },
      { status: 401 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;
    const category = (formData.get('category') as string) || 'general';

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // Allowed mime types
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'Invalid file type. Only JPEG, PNG, WebP, SVG, and GIF are supported.' },
        { status: 400 }
      );
    }

    const sanitizedCategory = category.toLowerCase().replace(/[^a-z0-9_-]/g, '');
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // 2. If Cloudinary is configured, upload directly to Cloudinary (Works 100% on Vercel)
    const isCloudinaryActive = getCloudinaryConfig();
    if (isCloudinaryActive) {
      const uploadResult = await new Promise<{ secure_url: string; public_id: string; bytes: number }>((resolve, reject) => {
        cloudinary.uploader
          .upload_stream(
            {
              folder: `mohanraj_legacy/${sanitizedCategory}`,
              resource_type: 'image',
              format: 'webp',
            },
            (error, result) => {
              if (error || !result) reject(error || new Error('Cloudinary upload failed'));
              else resolve(result as any);
            }
          )
          .end(buffer);
      });

      return NextResponse.json({
        success: true,
        url: uploadResult.secure_url,
        name: file.name,
        category: sanitizedCategory,
        size: `${Math.round((uploadResult.bytes || file.size) / 1024)} KB`,
        storage: 'cloudinary',
      });
    }

    // 3. Fallback: Local upload directory for local dev
    const uploadDir = path.join(process.cwd(), 'public', 'uploads', sanitizedCategory);
    await mkdir(uploadDir, { recursive: true });

    const originalName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
    const filename = `${Date.now()}-${originalName}`;
    const filePath = path.join(uploadDir, filename);

    await writeFile(filePath, buffer);
    const publicUrl = `/uploads/${sanitizedCategory}/${filename}`;

    return NextResponse.json({
      success: true,
      url: publicUrl,
      name: file.name,
      filename,
      category: sanitizedCategory,
      size: `${Math.round(file.size / 1024)} KB`,
      storage: 'local',
    });
  } catch (error: any) {
    console.error('File upload error:', error);
    return NextResponse.json(
      { error: error?.message || 'Failed to upload image' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  if (!verifyAdmin(request)) {
    return NextResponse.json(
      { error: 'Access forbidden' },
      { status: 401 }
    );
  }

  const results: Array<{ id: string; name: string; url: string; category: string; size: string; uploadedAt: string }> = [];

  // 1. Try Cloudinary if active
  const isCloudinaryActive = getCloudinaryConfig();
  if (isCloudinaryActive) {
    try {
      const searchRes = await cloudinary.search
        .expression('folder:mohanraj_legacy/*')
        .sort_by('created_at', 'desc')
        .max_results(50)
        .execute();

      if (searchRes.resources && searchRes.resources.length > 0) {
        for (const res of searchRes.resources) {
          // Cloudinary Search API leaves res.folder undefined, but public_id has full path:
          // e.g. "mohanraj_legacy/fashion/vh1wut392faxwlp8awnr"
          const parts = (res.public_id || '').split('/');
          let cat = 'fashion';
          if (parts.length >= 3) {
            cat = parts[1]; // "fashion", "furniture", "decor", "gifts"
          } else if (res.folder) {
            cat = res.folder.split('/').pop() || 'fashion';
          }

          results.push({
            id: res.public_id,
            name: `${res.filename || res.public_id.split('/').pop()}.${res.format}`,
            url: res.secure_url,
            category: cat,
            size: `${Math.round(res.bytes / 1024)} KB`,
            uploadedAt: new Date(res.created_at).toLocaleDateString(),
          });
        }
      }
    } catch (e) {
      console.warn('Could not list from Cloudinary, trying local storage:', e);
    }
  }

  // 2. Also read any local uploads
  try {
    const baseUploadsDir = path.join(process.cwd(), 'public', 'uploads');
    const categories = await readdir(baseUploadsDir).catch(() => []);

    for (const cat of categories) {
      const catPath = path.join(baseUploadsDir, cat);
      const catStat = await stat(catPath).catch(() => null);

      if (catStat && catStat.isDirectory()) {
        const files = await readdir(catPath).catch(() => []);
        for (const f of files) {
          const filePath = path.join(catPath, f);
          const fStat = await stat(filePath).catch(() => null);
          if (fStat && fStat.isFile()) {
            results.push({
              id: `${cat}-${f}`,
              name: f.replace(/^\d+-/, ''),
              url: `/uploads/${cat}/${f}`,
              category: cat,
              size: `${Math.round(fStat.size / 1024)} KB`,
              uploadedAt: new Date(fStat.mtime).toLocaleDateString(),
            });
          }
        }
      }
    }
  } catch {
    // ignore
  }

  return NextResponse.json({ items: results });
}

export async function DELETE(request: NextRequest) {
  if (!verifyAdmin(request)) {
    return NextResponse.json(
      { error: 'Access forbidden: Unauthorized admin request.' },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const { id, url } = body;

    if (!id && !url) {
      return NextResponse.json({ error: 'No media ID or URL specified' }, { status: 400 });
    }

    // 1. Try deleting from Cloudinary if it's a Cloudinary asset
    const isCloudinaryActive = getCloudinaryConfig();
    if (isCloudinaryActive && (url?.includes('cloudinary.com') || id?.startsWith('mohanraj_legacy/'))) {
      const publicId = id?.startsWith('mohanraj_legacy/')
        ? id
        : url ? url.split('/upload/')[1]?.replace(/^v\d+\//, '').replace(/\.[^/.]+$/, '') : id;

      if (publicId) {
        await cloudinary.uploader.destroy(publicId);
      }
    }

    // 2. Also try deleting from local filesystem if it's a local file (/uploads/...)
    if (url && url.startsWith('/uploads/')) {
      const localFilePath = path.join(process.cwd(), 'public', url);
      await unlink(localFilePath).catch(() => {});
    }

    return NextResponse.json({ success: true, message: 'Image deleted successfully' });
  } catch (error: any) {
    console.error('Delete image error:', error);
    return NextResponse.json(
      { error: error?.message || 'Failed to delete image' },
      { status: 500 }
    );
  }
}
