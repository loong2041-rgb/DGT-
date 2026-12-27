// Automatic Client-Side WebP Image Compressor for Exam Screenshots (iOS / iPadOS / Desktop)
window.DGT_IMG = (function () {
  const MAX_DIM = 1280; // Crisp enough for small English/Spanish exam text, tiny file size!
  const QUALITY = 0.78;

  function supportsWebP() {
    try {
      const c = document.createElement('canvas');
      c.width = 2;
      c.height = 2;
      return c.toDataURL('image/webp').startsWith('data:image/webp');
    } catch (_) {
      return false;
    }
  }

  function readAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('无法读取图片文件'));
      reader.readAsDataURL(file);
    });
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('图片解码失败'));
      img.src = src;
    });
  }

  async function compressFile(file) {
    const originalBytes = file.size || 0;
    const rawUrl = await readAsDataUrl(file);
    const img = await loadImage(rawUrl);

    let w = img.naturalWidth || img.width;
    let h = img.naturalHeight || img.height;
    if (w > MAX_DIM || h > MAX_DIM) {
      const ratio = Math.min(MAX_DIM / w, MAX_DIM / h);
      w = Math.round(w * ratio);
      h = Math.round(h * ratio);
    }

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);

    const useWebP = supportsWebP();
    const mime = useWebP ? 'image/webp' : 'image/jpeg';
    const ext = useWebP ? 'webp' : 'jpg';
    const dataUrl = canvas.toDataURL(mime, QUALITY);
    const base64 = dataUrl.split(',')[1] || '';
    const compressedBytes = Math.round((base64.length * 3) / 4);
    const savingsPct = originalBytes > 0 ? Math.max(0, Math.round((1 - compressedBytes / originalBytes) * 100)) : 0;

    return {
      dataUrl,
      base64,
      mime,
      ext,
      width: w,
      height: h,
      originalBytes,
      compressedBytes,
      savingsPct
    };
  }

  function formatBytes(bytes) {
    if (!bytes) return '0 B';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  return { compressFile, formatBytes, supportsWebP };
})();
