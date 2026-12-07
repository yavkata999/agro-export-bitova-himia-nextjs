import type { ImageLoaderProps } from 'next/image';

/**
 * Product images are hosted on Cloudinary. Instead of downloading the full-size
 * PNG, ask Cloudinary for a resized, auto-format (WebP/AVIF) version.
 * Non-Cloudinary URLs are returned unchanged.
 */
export default function cloudinaryLoader({ src, width, quality }: ImageLoaderProps): string {
    const marker = '/image/upload/';
    if (!src.includes('res.cloudinary.com') || !src.includes(marker)) return src;
    const params = `f_auto,c_limit,w_${width},q_${quality || 'auto'}`;
    return src.replace(marker, `${marker}${params}/`);
}
