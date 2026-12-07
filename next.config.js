/** @type {import('next').NextConfig} */
module.exports = {
    // Build to plain HTML/CSS/JS in ./out - upload that folder to cPanel.
    output: 'export',
    images: {
        // Product images live on Cloudinary; this asks Cloudinary for resized WebP/AVIF copies.
        loader: 'custom',
        loaderFile: './lib/cloudinaryLoader.ts',
        // Widths offered to the browser. Fewer sizes = smaller HTML.
        deviceSizes: [640, 828, 1200, 1920],
        imageSizes: [384],
    },
    reactStrictMode: true,
};
