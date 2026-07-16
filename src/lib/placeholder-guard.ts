const PLACEHOLDER_MARKERS = [
  "[INSERT",
  "TODO",
  "example.com",
  "PUBLIC CONTACT EMAIL",
  "FOUNDER NAME",
] as const;

export function checkForPlaceholders(content: string): string[] {
  return PLACEHOLDER_MARKERS.filter((marker) => content.includes(marker));
}

export function scanRenderedContent(): void {
  if (typeof document === "undefined") return;

  const bodyText = document.body.innerText || "";
  const found = checkForPlaceholders(bodyText);

  if (found.length > 0) {
    const message = `Placeholder markers found in rendered content: ${found.join(", ")}`;
    if (process.env.NODE_ENV === "production") {
      throw new Error(message);
    }
    console.warn(`[placeholder-guard] ${message}`);
  }
}
