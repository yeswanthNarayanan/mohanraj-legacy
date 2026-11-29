import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'MOHANRAJ LEGACY — A Lifestyle & Luxury Collection',
    short_name: 'Mohanraj Legacy',
    description:
      'Artisanal luxury accessories, bespoke home décor, handcrafted bamboo furniture, and luxury gifts in Salem, Tamil Nadu.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FCF9F8',
    theme_color: '#A83223',
    icons: [
      {
        src: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/favicon-32x32.png',
        sizes: '32x32',
        type: 'image/png',
      },
    ],
  };
}
