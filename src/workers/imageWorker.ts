interface WorkerData {
  imageDataUrl: string;
  targetSizeKB: number;
  maxWidth: number;
  maxHeight: number;
  format: "jpeg" | "png" | "webp";
}

interface WorkerResult {
  resizedImage?: string;
  fileSize?: number;
  progress?: number;
  error?: string;
}

let offscreenCanvas: OffscreenCanvas | null = null;
let offscreenCtx: OffscreenCanvasRenderingContext2D | null = null;

const initOffscreenCanvas = () => {
  if (!offscreenCanvas) {
    offscreenCanvas = new OffscreenCanvas(1, 1);
    offscreenCtx = offscreenCanvas.getContext("2d");
  }
};

const calculateFileSizeKB = (base64: string) => Math.round((base64.length * 3) / 4 / 1024);

const resizeImage = async (
  bitmap: ImageBitmap,
  width: number,
  height: number,
  quality: number,
  format: "jpeg" | "png" | "webp"
): Promise<string> => {
  if (!offscreenCanvas || !offscreenCtx) throw new Error("Canvas not initialized");
  offscreenCanvas.width = width;
  offscreenCanvas.height = height;
  offscreenCtx.clearRect(0, 0, width, height);
  offscreenCtx.drawImage(bitmap, 0, 0, width, height);

  const blob = await offscreenCanvas.convertToBlob({ type: `image/${format}`, quality });
  return await new Promise((res) => {
    const reader = new FileReader();
    reader.onloadend = () => res(reader.result as string);
    reader.readAsDataURL(blob);
  });
};

const scale = (width: number, height: number, factor: number) => ({ width: Math.round(width * factor), height: Math.round(height * factor) });

self.onmessage = async (evt: MessageEvent<WorkerData>) => {
  try {
    const { imageDataUrl, targetSizeKB, format } = evt.data;
    initOffscreenCanvas();
    const resp = await fetch(imageDataUrl);
    const blob = await resp.blob();
    const bitmap = await createImageBitmap(blob);

    let width = bitmap.width;
    let height = bitmap.height;
    let bestImage = imageDataUrl;
    let bestSize = calculateFileSizeKB(imageDataUrl);
    const upscale = targetSizeKB > bestSize;

    for (let i = 0; i < 20; i++) {
      if (upscale) ({ width, height } = scale(width, height, 1.05));
      else ({ width, height } = scale(width, height, 0.95));

      const quality = upscale ? 1.0 : 0.9;
      const candidate = await resizeImage(bitmap, width, height, quality, format);
      const size = calculateFileSizeKB(candidate);
      bestImage = candidate;
      bestSize = size;

      self.postMessage({ progress: Math.round(((i + 1) / 20) * 100) } as WorkerResult);

      if (Math.abs(size - targetSizeKB) <= 5) break;
    }

    self.postMessage({ resizedImage: bestImage, fileSize: bestSize, progress: 100 } as WorkerResult);
  } catch (err) {
    if (err instanceof Error) self.postMessage({ error: err.message } as WorkerResult);
    else self.postMessage({ error: "Unknown error" } as WorkerResult);
  }
};
