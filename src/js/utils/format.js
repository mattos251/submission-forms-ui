const BYTES_PER_KILOBYTE = 1024;
const BYTES_PER_MEGABYTE = 1024 * 1024;

export function formatFileSize(bytes) {
  if (bytes >= BYTES_PER_MEGABYTE) {
    return `${(bytes / BYTES_PER_MEGABYTE).toFixed(2)} MB`;
  }
  return `${(bytes / BYTES_PER_KILOBYTE).toFixed(2)} KB`;
}
