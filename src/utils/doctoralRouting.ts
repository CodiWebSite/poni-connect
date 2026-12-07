export function isDoctoralPublicAuthPath(path: string) {
  return path === '/auth' || path === '/auth/reset-password';
}