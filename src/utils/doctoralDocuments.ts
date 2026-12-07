export const DOCTORAL_MAX_FILE_SIZE = 20 * 1024 * 1024;
export function doctoralFileError(file: { size: number; name: string; type: string }) {
  if (file.size > DOCTORAL_MAX_FILE_SIZE) return 'Fișierul depășește 20 MB';
  if (!/\.(pdf|docx|png|jpe?g)$/i.test(file.name)) return 'Alege un fișier PDF, Word (.docx), PNG sau JPEG';
  return null;
}