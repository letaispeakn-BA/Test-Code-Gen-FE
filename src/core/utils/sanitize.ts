export function sanitizeInput(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}

export function isValidSearchQuery(query: string): boolean {
  if (query.length > 200) return false;
  const dangerousPattern = /<script|javascript:|on\w+\s*=/i;
  return !dangerousPattern.test(query);
}
