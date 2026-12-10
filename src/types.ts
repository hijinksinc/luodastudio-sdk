export interface MediaItem {
  id: string;
  siteId: string;
  filename: string;
  mimeType: string;
  bytes: number;
  variants: Record<string, string>;
  createdAt: string;
  altText?: string;
  focalX?: number;
  focalY?: number;
  folder?: string;
  tags?: string[];
  cropRect?: { left: number; top: number; width: number; height: number };
  width?: number;
  height?: number;
}

export interface Redirect {
  id: string;
  siteId: string;
  fromPath: string;
  toPath: string;
  statusCode: 301 | 302 | 307 | 308;
}
