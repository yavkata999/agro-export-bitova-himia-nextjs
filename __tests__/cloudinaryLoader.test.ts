import loader from '../lib/cloudinaryLoader';

describe('cloudinaryLoader', () => {
    it('asks Cloudinary for a resized, auto-format image', () => {
        expect(loader({ src: 'https://res.cloudinary.com/x/image/upload/v1/a.png', width: 640, quality: 75 }))
            .toBe('https://res.cloudinary.com/x/image/upload/f_auto,c_limit,w_640,q_75/v1/a.png');
    });

    it('leaves other URLs alone', () => {
        expect(loader({ src: 'https://example.com/a.png', width: 640 })).toBe('https://example.com/a.png');
    });
});
