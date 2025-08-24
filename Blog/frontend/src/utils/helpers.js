// Strip HTML tags from a string
export function stripHtml(html = '') {
  return html.replace(/<[^>]+>/g, '');
}

// Truncate text to specified length and add ellipsis
export function truncateText(text = '', maxLength = 100) {
  const clean = stripHtml(text);
  return clean.length > maxLength
    ? clean.substring(0, maxLength).trim() + '…'
    : clean;
}

// Format ISO date string to readable form, e.g., "Jan 1, 2025"
export function formatDate(isoString) {
  const date = new Date(isoString);
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

// Helper to build full API URL for file uploads, images, etc.
export function buildUrl(path) {
  const base = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
  return `${base}${path}`;
}
