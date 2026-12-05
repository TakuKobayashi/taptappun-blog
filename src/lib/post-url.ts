export function postUrl(slug: string) {
  return `/posts/${encodeURIComponent(slug)}`;
}
