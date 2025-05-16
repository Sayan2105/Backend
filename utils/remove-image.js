import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'


// only for ES6 modules
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export const removeImage = async (image) => {
    console.log('Removing image:', image);
    if (!image) return;
    const dir = path.resolve(__dirname, '../uploads');
    const imagePath = path.join(dir, image);

    try {
        await fs.unlink(imagePath);
        console.log('Image deleted successfully');
    } catch (err) {
        console.error('Error deleting image:', err);
    }
};
