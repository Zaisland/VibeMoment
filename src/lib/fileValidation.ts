export const MAX_IMAGE_FILE_SIZE = 10 * 1024 * 1024;

export const SUPPORTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

export const IMAGE_UPLOAD_ACCEPT = [
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ...SUPPORTED_IMAGE_TYPES,
].join(",");

export type ImageValidationErrorCode =
  "unsupported-type" | "file-too-large" | "invalid-content";

export type ImageValidationResult =
  | { valid: true }
  | {
      valid: false;
      code: ImageValidationErrorCode;
      message: string;
    };

export interface ImageValidationOptions {
  allowedTypes?: readonly string[];
  maxSizeBytes?: number;
}

function formatFileSize(bytes: number): string {
  const megabytes = bytes / (1024 * 1024);
  return Number.isInteger(megabytes)
    ? `${megabytes} MB`
    : `${megabytes.toFixed(1)} MB`;
}

function hasBytesAt(
  bytes: Uint8Array,
  offset: number,
  expected: readonly number[],
): boolean {
  return expected.every((value, index) => bytes[offset + index] === value);
}

function detectImageType(bytes: Uint8Array): string | null {
  if (hasBytesAt(bytes, 0, [0xff, 0xd8, 0xff])) {
    return "image/jpeg";
  }

  if (hasBytesAt(bytes, 0, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) {
    return "image/png";
  }

  if (
    hasBytesAt(bytes, 0, [0x52, 0x49, 0x46, 0x46]) &&
    hasBytesAt(bytes, 8, [0x57, 0x45, 0x42, 0x50])
  ) {
    return "image/webp";
  }

  return null;
}

export async function validateImageFile(
  file: File,
  options: ImageValidationOptions = {},
): Promise<ImageValidationResult> {
  const allowedTypes = options.allowedTypes ?? SUPPORTED_IMAGE_TYPES;
  const maxSizeBytes = options.maxSizeBytes ?? MAX_IMAGE_FILE_SIZE;
  const normalizedType = file.type.trim().toLowerCase();

  if (
    !normalizedType ||
    !allowedTypes.some(
      (allowedType) => allowedType.toLowerCase() === normalizedType,
    )
  ) {
    return {
      valid: false,
      code: "unsupported-type",
      message: "Unsupported image format. Choose a JPEG, PNG, or WebP image.",
    };
  }

  if (file.size > maxSizeBytes) {
    return {
      valid: false,
      code: "file-too-large",
      message: `Image is larger than ${formatFileSize(maxSizeBytes)}. Choose a smaller file.`,
    };
  }

  const header = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  if (detectImageType(header) !== normalizedType) {
    return {
      valid: false,
      code: "invalid-content",
      message:
        "This file does not contain a valid JPEG, PNG, or WebP image. Choose another file.",
    };
  }

  return { valid: true };
}
