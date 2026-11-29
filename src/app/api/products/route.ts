import { NextRequest, NextResponse } from 'next/server';
import { readFile, writeFile, mkdir } from 'fs/promises';
import path from 'path';
import { INITIAL_PRODUCTS } from '@/data/initialProducts';
import { Product } from '@/types/store';

const DATA_DIR = path.join(process.cwd(), 'src', 'data');
const FILE_PATH = path.join(DATA_DIR, 'products.json');

async function readProductsFromFile(): Promise<Product[]> {
  try {
    const raw = await readFile(FILE_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // File doesn't exist or is empty
  }
  return INITIAL_PRODUCTS;
}

async function writeProductsToFile(products: Product[]): Promise<void> {
  try {
    await mkdir(DATA_DIR, { recursive: true });
    await writeFile(FILE_PATH, JSON.stringify(products, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to write products to file:', err);
  }
}

export async function GET() {
  const products = await readProductsFromFile();
  return NextResponse.json({ products, total: products.length });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const product: Product = body.product || body;

    if (!product || !product.id || !product.title) {
      return NextResponse.json({ error: 'Invalid product data' }, { status: 400 });
    }

    const current = await readProductsFromFile();
    const updated = [product, ...current.filter((p) => p.id !== product.id)];

    await writeProductsToFile(updated);

    return NextResponse.json({ success: true, product, total: updated.length });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Failed to save product' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const body = await request.json();
    const productId: string = body.id || body.productId;

    if (!productId) {
      return NextResponse.json({ error: 'Product ID required' }, { status: 400 });
    }

    const current = await readProductsFromFile();
    const updated = current.filter((p) => p.id !== productId);

    await writeProductsToFile(updated);

    return NextResponse.json({ success: true, deletedId: productId, total: updated.length });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Failed to delete product' }, { status: 500 });
  }
}
