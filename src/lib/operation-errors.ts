const CODES = new Set(['EMPTY_DOCUMENT','DOCUMENT_TOO_LARGE','UNSUPPORTED_DOCUMENT','CORRUPT_DOCUMENT','NO_DOCUMENT_TEXT','LEGACY_WORD','AI_BUSY','AI_CREDITS','AI_UNAVAILABLE','AI_INCOMPLETE','AI_FILTERED','SAVE_FAILED']);
/** Never echo provider/database errors or document text into notifications. */
export function operationErrorKey(error: unknown): string {
  return error instanceof Error && CODES.has(error.message) ? `errors.${error.message}` : 'workspace.failed';
}
