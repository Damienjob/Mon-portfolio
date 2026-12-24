/** Build a public asset URL that also works from the GitHub Pages project path. */
export function assetUrl(path: string) {
  const base = import.meta.env.BASE_URL;
  return `${base}${path.replace(/^\/+/, "")}`;
}
