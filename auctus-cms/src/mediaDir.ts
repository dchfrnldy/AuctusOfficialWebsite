import path from 'node:path'
import { fileURLToPath } from 'node:url'

// Where uploaded images are stored on disk.
export const MEDIA_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../media')
