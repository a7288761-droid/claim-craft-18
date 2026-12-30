export const MAX_DOCUMENT_SIZE = 20 * 1024 * 1024;
const TYPES: Record<string, string> = {
  pdf: 'application/pdf', doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', heic: 'image/heic',
};
export function documentMime(file: Pick<File, 'name' | 'type'>) {
  const extension = file.name.toLowerCase().split('.').pop() ?? '';
  return TYPES[extension] ?? file.type.toLowerCase();
}
export function documentValidationError(file: Pick<File, 'name' | 'type' | 'size'>) {
  if (!file.size) return 'EMPTY_DOCUMENT';
  if (file.size > MAX_DOCUMENT_SIZE) return 'DOCUMENT_TOO_LARGE';
  const mime = documentMime(file);
  if (!Object.values(TYPES).includes(mime)) return 'UNSUPPORTED_DOCUMENT';
  if (file.type && file.type !== 'application/octet-stream' && file.type.toLowerCase() !== mime) return 'UNSUPPORTED_DOCUMENT';
  return null;
}
/** Check the bytes too: a renamed executable is not a document. */
export async function validateDocument(file: File) {
  const error = documentValidationError(file);
  if (error) throw new Error(error);
  const bytes = new Uint8Array(await file.slice(0, 1024).arrayBuffer());
  const ascii = new TextDecoder('latin1').decode(bytes);
  const mime = documentMime(file);
  const starts = (...values: number[]) => values.every((v, i) => bytes[i] === v);
  const valid = mime === 'application/pdf' ? ascii.includes('%PDF-')
    : mime.includes('wordprocessingml') ? starts(0x50, 0x4b, 0x03, 0x04)
    : mime === 'application/msword' ? starts(0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1)
    : mime === 'image/png' ? starts(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a)
    : mime === 'image/jpeg' ? starts(0xff, 0xd8, 0xff)
    : mime === 'image/webp' ? ascii.startsWith('RIFF') && ascii.slice(8, 12) === 'WEBP'
    : ascii.slice(4, 8) === 'ftyp' && /heic|heix|hevc|mif1/.test(ascii.slice(8, 32));
  if (!valid) throw new Error('CORRUPT_DOCUMENT');
}
