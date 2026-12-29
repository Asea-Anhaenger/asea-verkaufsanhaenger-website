import { afterEach, describe, expect, it, vi } from 'vitest';
import { ImageValidationError, MAX_IMAGE_UPLOAD_SIZE, validateImageContent, validateImageFile } from './imageUploads';

function createFile(name: string, type: string, size = 1024) {
  return new File([new Uint8Array(size)], name, { type });
}

describe('image upload validation', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('rejects conflicting extensions, types and file signatures', async () => {
    expect(() => validateImageFile(createFile('wrong.png', 'image/jpeg'))).toThrow(ImageValidationError);
    await expect(validateImageContent(createFile('empty.jpg', 'image/jpeg'))).rejects.toThrow(ImageValidationError);
    await expect(validateImageContent(new File(['GIF89a'], 'wrong.png'))).rejects.toThrow(ImageValidationError);
  });

  it('requires successful decoding even when the file signature matches', async () => {
    const decode = vi.fn().mockRejectedValueOnce(new Error('corrupt')).mockResolvedValueOnce(undefined);
    vi.stubGlobal('Image', class { decode = decode; });
    const file = new File(['RIFF1234WEBP'], 'photo.webp');
    await expect(validateImageContent(file)).rejects.toThrow(ImageValidationError);
    await expect(validateImageContent(file)).resolves.toBe('image/webp');
  });

  it('accepts JPG images', () => {
    expect(() => validateImageFile(createFile('review.jpg', 'image/jpeg'))).not.toThrow();
  });

  it('accepts PNG images', () => {
    expect(() => validateImageFile(createFile('review.png', 'image/png'))).not.toThrow();
  });

  it('accepts WebP images', () => {
    expect(() => validateImageFile(createFile('review.webp', 'image/webp'))).not.toThrow();
  });

  it('accepts mobile images when the browser omits the MIME type but keeps a valid extension', () => {
    expect(() => validateImageFile(createFile('mobile-photo.jpeg', ''))).not.toThrow();
  });

  it('rejects unsupported file types', () => {
    try {
      validateImageFile(createFile('document.pdf', 'application/pdf'));
      throw new Error('Expected unsupported file type to be rejected.');
    } catch (error) {
      expect(error).toBeInstanceOf(ImageValidationError);
      expect((error as ImageValidationError).translationKey).toBe('image_upload_invalid_type');
    }
  });

  it('rejects unsupported MIME types even when the file extension looks like an image', () => {
    expect(() => validateImageFile(createFile('renamed.jpg', 'application/pdf'))).toThrow(ImageValidationError);
  });

  it('rejects files larger than 5 MB', () => {
    try {
      validateImageFile(createFile('large.jpg', 'image/jpeg', MAX_IMAGE_UPLOAD_SIZE + 1));
      throw new Error('Expected oversized image to be rejected.');
    } catch (error) {
      expect(error).toBeInstanceOf(ImageValidationError);
      expect((error as ImageValidationError).translationKey).toBe('image_upload_too_large');
    }
  });
});
