import { isSupabaseConfigured, supabase } from './supabase';

export type ImageUploadFolder = 'references' | 'models';

export const ASEA_UPLOADS_BUCKET = 'asea-uploads';
export const MAX_IMAGE_UPLOAD_SIZE = 5 * 1024 * 1024;
export const ACCEPTED_IMAGE_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
export const ACCEPTED_IMAGE_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp', 'gif'];

export class ImageValidationError extends Error {
  constructor(public readonly translationKey: 'image_upload_invalid_type' | 'image_upload_too_large') {
    super(translationKey);
    this.name = 'ImageValidationError';
  }
}

const EXTENSION_BY_MIME_TYPE: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
};

function getSafeFileExtension(file: File) {
  const fromType = EXTENSION_BY_MIME_TYPE[file.type];
  if (fromType) return fromType;

  const fromName = file.name.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '');
  return fromName && ACCEPTED_IMAGE_EXTENSIONS.includes(fromName) ? fromName : 'jpg';
}

function createUploadPath(file: File, folder: ImageUploadFolder) {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const randomPart =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

  return `${folder}/${year}-${month}/${randomPart}.${getSafeFileExtension(file)}`;
}

export function validateImageFile(file: File) {
  const extension = file.name.split('.').pop()?.toLowerCase() ?? '';
  const hasAcceptedMimeType = ACCEPTED_IMAGE_MIME_TYPES.includes(file.type);
  const hasAcceptedExtension = ACCEPTED_IMAGE_EXTENSIONS.includes(extension);
  const hasUnknownMimeType = !file.type;

  if (!hasAcceptedExtension || (!hasUnknownMimeType &&
      (!hasAcceptedMimeType || EXTENSION_BY_MIME_TYPE[file.type] !== (extension === 'jpeg' ? 'jpg' : extension)))) {
    throw new ImageValidationError('image_upload_invalid_type');
  }

  if (file.size > MAX_IMAGE_UPLOAD_SIZE) {
    throw new ImageValidationError('image_upload_too_large');
  }
}

export async function validateImageContent(file: File) {
  validateImageFile(file);
  const bytes = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const header = String.fromCharCode(...bytes);
  const mime = header.startsWith('\xff\xd8\xff') ? 'image/jpeg'
    : header.startsWith('\x89PNG\r\n\x1a\n') ? 'image/png'
    : /^GIF8[79]a/.test(header) ? 'image/gif'
    : header.startsWith('RIFF') && header.slice(8) === 'WEBP' ? 'image/webp'
    : '';
  const extension = file.name.split('.').pop()?.toLowerCase();
  if (!mime || EXTENSION_BY_MIME_TYPE[mime] !== (extension === 'jpeg' ? 'jpg' : extension)) {
    throw new ImageValidationError('image_upload_invalid_type');
  }

  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
  } catch {
    throw new ImageValidationError('image_upload_invalid_type');
  } finally {
    URL.revokeObjectURL(url);
  }
  return mime;
}

export async function uploadImageFile(file: File, folder: ImageUploadFolder) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('image_upload_error');
  }

  const contentType = await validateImageContent(file);

  const path = createUploadPath(file, folder);
  const { error } = await supabase.storage
    .from(ASEA_UPLOADS_BUCKET)
    .upload(path, file, {
      cacheControl: '31536000',
      contentType,
      upsert: false,
    });

  if (error) {
    throw new Error('image_upload_error');
  }

  const { data } = supabase.storage.from(ASEA_UPLOADS_BUCKET).getPublicUrl(path);

  if (!data.publicUrl) {
    throw new Error('image_upload_error');
  }

  return data.publicUrl;
}
