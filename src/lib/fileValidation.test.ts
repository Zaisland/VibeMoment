import { describe, expect, it } from "vitest";
import {
  IMAGE_UPLOAD_ACCEPT,
  MAX_IMAGE_FILE_SIZE,
  validateImageFile,
} from "./fileValidation";

const signatures: Record<string, readonly number[]> = {
  "image/jpeg": [0xff, 0xd8, 0xff, 0xe0],
  "image/png": [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a],
  "image/webp": [
    0x52, 0x49, 0x46, 0x46, 0x04, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50,
  ],
};

function imageFile(type: string, size = 16, name = "upload.png"): File {
  const bytes = new Uint8Array(size);
  const signature = signatures[type] ?? [];
  bytes.set(signature.slice(0, size));
  return new File([bytes], name, { type });
}

describe("validateImageFile", () => {
  it.each(["image/jpeg", "image/png", "image/webp"])(
    "accepts the supported %s MIME type",
    async (type) => {
      await expect(validateImageFile(imageFile(type))).resolves.toEqual({
        valid: true,
      });
    },
  );

  it.each(["", "image/gif", "image/svg+xml", "application/pdf"])(
    "rejects the unsupported %s MIME type",
    async (type) => {
      const result = await validateImageFile(imageFile(type));

      expect(result.valid).toBe(false);
      if (!result.valid) {
        expect(result.code).toBe("unsupported-type");
        expect(result.message).not.toHaveLength(0);
      }
    },
  );

  it("accepts a file at the default size boundary", async () => {
    await expect(
      validateImageFile(imageFile("image/png", MAX_IMAGE_FILE_SIZE)),
    ).resolves.toEqual({ valid: true });
  });

  it("rejects a file larger than the default size boundary", async () => {
    const result = await validateImageFile(
      imageFile("image/png", MAX_IMAGE_FILE_SIZE + 1),
    );

    expect(result.valid).toBe(false);
    if (!result.valid) {
      expect(result.code).toBe("file-too-large");
      expect(result.message).not.toHaveLength(0);
    }
  });

  it("rejects content that does not match the declared MIME type", async () => {
    const spoofedFile = new File([new Uint8Array(16)], "spoofed.png", {
      type: "image/png",
    });

    await expect(validateImageFile(spoofedFile)).resolves.toMatchObject({
      valid: false,
      code: "invalid-content",
    });
  });

  it("rejects a valid image signature with a mismatched MIME type", async () => {
    const jpegBytes = new Uint8Array(16);
    jpegBytes.set(signatures["image/jpeg"]);
    const mismatchedFile = new File([jpegBytes], "mismatch.png", {
      type: "image/png",
    });

    await expect(validateImageFile(mismatchedFile)).resolves.toMatchObject({
      valid: false,
      code: "invalid-content",
    });
  });

  it("supports a restricted MIME allowlist", async () => {
    const options = { allowedTypes: ["image/png"] as const };

    await expect(
      validateImageFile(imageFile("image/png"), options),
    ).resolves.toEqual({
      valid: true,
    });
    await expect(
      validateImageFile(imageFile("image/jpeg"), options),
    ).resolves.toMatchObject({
      valid: false,
      code: "unsupported-type",
    });
  });

  it("supports a custom maximum file size", async () => {
    await expect(
      validateImageFile(imageFile("image/webp", 5), {
        maxSizeBytes: 4,
      }),
    ).resolves.toMatchObject({
      valid: false,
      code: "file-too-large",
    });
  });

  it("exports a browser file-input accept value matching supported types", () => {
    const acceptedValues = IMAGE_UPLOAD_ACCEPT.split(",");

    expect(acceptedValues).toEqual(
      expect.arrayContaining(["image/jpeg", "image/png", "image/webp"]),
    );
  });
});
