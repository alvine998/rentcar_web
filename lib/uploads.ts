import path from "node:path";

export const EXT_BY_TYPE: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/avif": ".avif",
  "image/gif": ".gif",
};

export const TYPE_BY_EXT: Record<string, string> = Object.fromEntries(
  Object.entries(EXT_BY_TYPE).map(([mime, ext]) => [ext, mime]),
);

export function uploadRootDir() {
  return path.resolve(process.env.UPLOAD_DIR || path.join(process.cwd(), "uploads"));
}

/**
 * Resolves a request path inside uploadRootDir(), returning null on traversal
 * attempts or unsupported extensions.
 */
export function resolveUploadPath(segments: string[]): { filePath: string; contentType: string } | null {
  if (!segments.length || segments.some((s) => !s || s === "." || s === ".." || s.includes("/") || s.includes("\\"))) {
    return null;
  }

  const root = uploadRootDir();
  const filePath = path.resolve(root, ...segments);
  if (!filePath.startsWith(`${root}${path.sep}`)) {
    return null;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = TYPE_BY_EXT[ext];
  if (!contentType) {
    return null;
  }

  return { filePath, contentType };
}
