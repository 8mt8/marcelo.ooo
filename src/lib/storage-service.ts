import { supabase } from './supabase';

export interface UploadResult {
  url: string;
  path: string;
}

export async function uploadFile(
  file: File,
  entryId: string,
  folder: 'covers' | 'gallery' = 'gallery'
): Promise<UploadResult> {
  // Generate unique filename
  const fileExt = file.name.split('.').pop();
  const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
  const filePath = `entries/${entryId}/${folder}/${fileName}`;

  // Upload file
  const { data, error } = await supabase.storage
    .from('timeline')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false
    });

  if (error) throw error;

  // Get public URL
  const { data: { publicUrl } } = supabase.storage
    .from('timeline')
    .getPublicUrl(filePath);

  return {
    url: publicUrl,
    path: filePath
  };
}

export async function deleteFile(path: string): Promise<void> {
  const { error } = await supabase.storage
    .from('timeline')
    .remove([path]);

  if (error) throw error;
}

export function getFilePathFromUrl(url: string): string | null {
  try {
    const urlObj = new URL(url);
    const pathMatch = urlObj.pathname.match(/\/storage\/v1\/object\/public\/timeline\/(.+)$/);
    return pathMatch ? pathMatch[1] : null;
  } catch {
    return null;
  }
}

// Validate file type and size
export function validateFile(file: File): { valid: boolean; error?: string } {
  const maxSize = 10 * 1024 * 1024; // 10MB
  const allowedTypes = [
    'image/jpeg',
    'image/png', 
    'image/webp',
    'image/gif',
    'video/mp4',
    'video/webm'
  ];

  if (!allowedTypes.includes(file.type)) {
    return {
      valid: false,
      error: 'File type not supported. Please upload images (JPEG, PNG, WebP, GIF) or videos (MP4, WebM).'
    };
  }

  if (file.size > maxSize) {
    return {
      valid: false,
      error: 'File size too large. Please upload files smaller than 10MB.'
    };
  }

  return { valid: true };
}