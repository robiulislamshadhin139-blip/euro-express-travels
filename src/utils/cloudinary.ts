/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CloudinaryUploadResult {
  secure_url: string;
  public_id: string;
  format: string;
  bytes: number;
  resource_type: string;
  created_at: string;
  original_filename?: string;
}

/**
 * Optimizes Cloudinary image URLs by inserting automatic resizing (width), 
 * quality compression (q_auto), and next-gen format conversion (f_auto)
 * for lightning-fast web loading.
 */
export function optimizeCloudinaryUrl(url?: string, width: number = 1000): string {
  if (!url || !url.includes('res.cloudinary.com')) return url || '';
  if (url.includes('/upload/w_') || url.includes('/upload/q_')) return url; // already optimized
  return url.replace('/upload/', `/upload/w_${width},q_auto,f_auto/`);
}

/**
 * Automatically compresses image files to stay strictly under the target maximum size (default: 200 KB)
 * in browser memory using HTML5 Canvas before uploading to Cloudinary.
 */
export async function compressImageToTargetSize(
  file: File,
  maxSizeBytes: number = 200 * 1024 // 200 KB
): Promise<File> {
  if (!file.type.startsWith('image/') || file.type.includes('svg') || file.type.includes('gif')) {
    return file;
  }

  // If already under target size and reasonable dimensions, no aggressive re-compression needed
  if (file.size <= maxSizeBytes) {
    return file;
  }

  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        // Scale maximum dimensions to a crisp 1400px boundary
        const maxDim = 1400;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(file);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);

        // Iterative compression starting at 0.82 down to 0.4 to guarantee <= 200 KB
        const mimeType = 'image/jpeg';

        const tryCompress = (q: number) => {
          canvas.toBlob(
            (blob) => {
              if (!blob) {
                resolve(file);
                return;
              }

              // If within target 200KB or reached quality floor
              if (blob.size <= maxSizeBytes || q <= 0.4) {
                // If still over 200KB at lowest quality, scale resolution down by 25% and retry
                if (blob.size > maxSizeBytes && (width > 600 || height > 600)) {
                  width = Math.round(width * 0.75);
                  height = Math.round(height * 0.75);
                  canvas.width = width;
                  canvas.height = height;
                  ctx.drawImage(img, 0, 0, width, height);
                  tryCompress(0.75);
                  return;
                }

                const baseName = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
                const compressedFile = new File([blob], `${baseName}.jpg`, {
                  type: 'image/jpeg',
                  lastModified: Date.now(),
                });
                resolve(compressedFile);
              } else {
                tryCompress(Math.max(0.4, Number((q - 0.1).toFixed(2))));
              }
            },
            mimeType,
            q
          );
        };

        tryCompress(0.82);
      };
      img.onerror = () => resolve(file);
      img.src = e.target?.result as string;
    };
    reader.onerror = () => resolve(file);
    reader.readAsDataURL(file);
  });
}

/**
 * Uploads a file directly to Cloudinary using an Unsigned Upload Preset.
 * Automatically compresses any image to under 200 KB before upload.
 * Tracks live progress percentage and automatically returns an optimized compressed URL.
 */
export async function uploadFileToCloudinary(
  file: File,
  cloudName: string = 'lbbij0gf',
  uploadPreset: string = 'euro_docs',
  folder: string = 'documents',
  onProgress?: (progress: number) => void
): Promise<CloudinaryUploadResult> {
  // Automatically compress any image to under 200 KB before upload
  let fileToUpload: File = file;
  if (file.type.startsWith('image/')) {
    try {
      fileToUpload = await compressImageToTargetSize(file, 200 * 1024);
    } catch (compressionErr) {
      console.warn('Image client compression fallback to original:', compressionErr);
    }
  }

  return new Promise((resolve, reject) => {
    // Determine resource type: 'auto' is best for images and pdfs/documents
    const isImage = fileToUpload.type.startsWith('image/');
    const resourceType = isImage ? 'image' : 'auto';
    const uploadUrl = `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`;

    const formData = new FormData();
    formData.append('file', fileToUpload);
    formData.append('upload_preset', uploadPreset);
    if (folder) {
      formData.append('folder', folder);
    }

    const xhr = new XMLHttpRequest();
    xhr.open('POST', uploadUrl, true);

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && onProgress) {
        const percent = Math.round((event.loaded / event.total) * 100);
        onProgress(percent);
      }
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const response = JSON.parse(xhr.responseText) as CloudinaryUploadResult;
          // Automatically compress and optimize the returned secure_url for fast web loading
          if (response && response.secure_url && response.resource_type === 'image') {
            response.secure_url = optimizeCloudinaryUrl(response.secure_url, 1200);
          }
          resolve(response);
        } catch (e) {
          reject(new Error('ক্লাউডিনারি রেসপন্স পার্স করতে সমস্যা হয়েছে।'));
        }
      } else {
        try {
          const errResponse = JSON.parse(xhr.responseText);
          const errMsg = errResponse?.error?.message || xhr.statusText;
          if (errMsg.toLowerCase().includes('upload preset')) {
            reject(new Error(`ক্লাউডিনারি Upload Preset "${uploadPreset}" পাওয়া যায়নি। অনুগ্রহ করে আপনার Cloudinary ড্যাশবোর্ডে "Unsigned" মোডে এই Preset তৈরি করুন অথবা সেটিংস থেকে পরিবর্তন করুন।`));
          } else {
            reject(new Error(`ক্লাউডিনারি আপলোড ত্রুটি: ${errMsg}`));
          }
        } catch {
          reject(new Error(`আপলোড ব্যর্থ হয়েছে (${xhr.status}): ${xhr.statusText}`));
        }
      }
    };

    xhr.onerror = () => {
      reject(new Error('ক্লাউডিনারি সার্ভারের সাথে সংযোগ বিচ্ছিন্ন হয়েছে। অনুগ্রহ করে ইন্টারনেট সংযোগ চেক করুন।'));
    };

    xhr.send(formData);
  });
}
