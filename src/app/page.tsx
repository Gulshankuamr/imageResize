"use client";

import React, { useState, useRef } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, Download, Image as ImageIcon, RefreshCw } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { readableBytes } from "@/lib/utils";
import Wrapper from "@/components/wrapper";
import ImageResizeSteps from "@/components/imageResizeSteps";

interface ImageInfo {
  originalSize: number;
  resizedSize: number;
  name: string;
}

interface WorkerMessage {
  resizedImage?: string;
  fileSize?: number;
  progress?: number;
  error?: string;
}

export default function ImageResizePage() {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [format, setFormat] = useState<"jpeg" | "png" | "webp">("jpeg");
  const [loading, setLoading] = useState<boolean>(false);
  const [imageInfo, setImageInfo] = useState<ImageInfo | null>(null);
  const [progress, setProgress] = useState<number>(0);
  const [targetSize, setTargetSize] = useState<number>(100);
  const [unit, setUnit] = useState<"KB" | "MB">("KB");
  const workerRef = useRef<Worker | null>(null);

  // 🎥 Video upload/preview
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setVideoSrc(URL.createObjectURL(file));
  };

  // 🖼️ Image Upload
  const onDrop = (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please upload an image file");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("File size should be less than 10MB");
      return;
    }
    setError(null);
    setProgress(0);

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result;
      if (!result) {
        setError("Failed to load image. Please try again.");
        return;
      }
      const img = document.createElement("img");
      img.onload = () => {
        setImage(img);
        setPreview(result as string);
        setImageInfo({ originalSize: Math.round(file.size), resizedSize: 0, name: file.name });
      };
      img.src = result as string;
    };
    reader.readAsDataURL(file);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: false,
    maxSize: 10 * 1024 * 1024,
    accept: { "image/*": [] },
  });

  // 🔄 Resize
  const handleResize = () => {
    if (!image || !imageInfo || !preview) return;

    setLoading(true);
    setProgress(0);

    if (workerRef.current) {
      workerRef.current.terminate();
      workerRef.current = null;
    }

    workerRef.current = new Worker(new URL("../workers/imageWorker.ts", import.meta.url));

    workerRef.current.onmessage = (event: MessageEvent<WorkerMessage>) => {
      const { resizedImage, fileSize, progress: p, error } = event.data;

      if (error) {
        setError(error);
        setLoading(false);
        workerRef.current?.terminate();
        workerRef.current = null;
        return;
      }

      if (p !== undefined) setProgress(p);

      if (p === 100 && resizedImage) {
        const link = document.createElement("a");
        const fileName = imageInfo.name.replace(/\.[^/.]+$/, "");
        link.download = `${fileName}-resized.${format}`;
        link.href = resizedImage;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        setImageInfo((prev) => (prev ? { ...prev, resizedSize: fileSize ?? 0 } : null));
        setLoading(false);
        workerRef.current?.terminate();
        workerRef.current = null;
      }
    };

    const targetKB = unit === "MB" ? targetSize * 1024 : targetSize;

    workerRef.current.postMessage({
      imageDataUrl: preview,
      targetSizeKB: targetKB,
      maxWidth: 800,
      maxHeight: 800,
      format,
    });
  };

  return (
    <Wrapper as="section" className="w-full py-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* 🎥 Video Preview */}
        <div className="relative flex flex-col items-center justify-center bg-pink-100 rounded-2xl p-4">
          <div className="relative w-full max-w-sm rounded-2xl shadow-lg overflow-hidden bg-pink-500">
            <video
              src={videoSrc || "/media_198a3f498fd9b7787be5fb977c01a368a13230436.mp4"}
              autoPlay
              muted
              loop
              controls
              className="object-cover w-full h-80"
            />
          </div>
          <input type="file" accept="video/*" onChange={handleVideoUpload} className="mt-4" />
        </div>

        {/* 🖼️ Image Upload + Options */}
        <Card className="shadow-md bg-pink-100">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-center">Image Resizer</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {!preview ? (
              <div
                {...getRootProps()}
                className={`flex flex-col items-center justify-center gap-4 p-8 border-2 rounded-lg transition-colors ${
                  isDragActive ? "border-blue-500 bg-blue-50" : "border-gray-300 bg-white"
                } cursor-pointer text-center`}
              >
                <input {...getInputProps()} />
                <ImageIcon className="w-12 h-12 text-gray-400" />
                <p className="text-gray-500">
                  Drag & Drop or Click to upload (PNG/JPG/WebP up to 10MB)
                </p>
                <Button
                  variant="ghost"
                  className="flex items-center gap-2 px-5 py-2 rounded-lg border border-gray-200 text-gray-700 shadow-sm hover:border-blue-400 hover:bg-blue-50 hover:text-blue-600 transition-all duration-300 bg-sky-500/100"
                >
                  <Upload className="w-4 h-4" />
                  <b className="text-black">Choose Image</b>
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Preview */}
                <div className="w-full flex justify-center">
                  <img src={preview} alt="Preview" className="max-h-48 rounded-lg shadow object-contain" />
                </div>

                {imageInfo && (
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p>Original Size</p>
                      <p className="font-medium border-2 border-gray-600 w-[320px] h-8 pt-1 rounded-md">
                        {readableBytes(imageInfo.originalSize)}
                      </p>
                    </div>
                    {imageInfo.resizedSize > 0 && (
                      <div>
                        <p>Resized Size</p>
                        <p className="font-medium">{readableBytes(imageInfo.resizedSize * 1024)}</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Target Size */}
                <div className="flex gap-2 items-center">
                  <div className="flex-1">
                    <label className="text-sm font-medium">Target Size</label>
                    <Input
                      value={targetSize.toString()}
                      type="number"
                      min={1}
                      onChange={(e) => setTargetSize(e.target.valueAsNumber || 1)}
                      className="border-2 border-gray-600"
                    />
                  </div>
                  <Select value={unit} onValueChange={(v) => setUnit(v as "KB" | "MB")}>
                    <SelectTrigger className="w-24 border-2 border-gray-600">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="KB">KB</SelectItem>
                      <SelectItem value="MB">MB</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Format */}
                <div className="space-y-1">
                  <label className="text-sm font-medium">Output Format</label>
                  <Select value={format} onValueChange={(v) => setFormat(v as "jpeg" | "png" | "webp")}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="jpeg">JPEG</SelectItem>
                      <SelectItem value="png">PNG</SelectItem>
                      <SelectItem value="webp">WebP</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Progress */}
                {loading && (
                  <div className="space-y-2">
                    <Progress value={progress} />
                    <p className="text-sm text-center text-gray-500">Processing image... {progress}%</p>
                  </div>
                )}

                <Button
                  className="w-full bg-primary text-white hover:bg-primary/90"
                  onClick={handleResize}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4 mr-2" />
                      Download Resized Image
                    </>
                  )}
                </Button>
              </div>
            )}

            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Steps Section */}
      <div className="mt-10">
        <ImageResizeSteps />
      </div>
    </Wrapper>
  );
}
