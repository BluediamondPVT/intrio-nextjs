"use client";

import { ImagePlus, Trash2, Upload } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

export const STUDIO_PRESET_IMAGES = [
  "/images/projects-wide/1.webp",
  "/images/projects-wide/2.webp",
  "/images/projects-wide/3.webp",
  "/images/projects-wide/4.webp",
  "/images/projects-wide/5.webp",
  "/images/projects-wide/6.webp",
  "/images/slider/1.webp",
  "/images/slider-wide/2.webp",
  "/images/misc/l1.webp",
  "/images/misc/l2.webp",
  "/images/misc/l3.webp",
  "/images/misc/s1.webp",
  "/images/misc/s2.webp",
];

function compressImageToWebpFile(file: File, maxWidth = 1600): Promise<File> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onerror = () => resolve(file);
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => resolve(file);
      img.onload = () => {
        const ratio = img.width > maxWidth ? maxWidth / img.width : 1;
        const width = Math.round(img.width * ratio);
        const height = Math.round(img.height * ratio);
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(file);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob(
          (blob) => {
            if (!blob) {
              resolve(file);
              return;
            }
            const cleanName = file.name.replace(/\.[^/.]+$/, "") || "image";
            resolve(new File([blob], `${cleanName}.webp`, { type: "image/webp" }));
          },
          "image/webp",
          0.85
        );
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export async function uploadProjectImage(file: File): Promise<string> {
  const optimizedFile = await compressImageToWebpFile(file);
  const formData = new FormData();
  formData.append("file", optimizedFile);

  const res = await fetch("/api/upload", {
    method: "POST",
    body: formData,
  });

  const data = (await res.json()) as { url?: string; error?: string };
  if (!res.ok || !data.url) {
    throw new Error(data.error || "Image upload failed.");
  }
  return data.url;
}

interface ImageFieldProps {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  hint?: string;
}

export function ImageField({ label, value, onChange, hint }: ImageFieldProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [showPresets, setShowPresets] = useState(false);
  const [busy, setBusy] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFile = async (file?: File) => {
    if (!file) return;
    setBusy(true);
    setUploadError(null);
    try {
      const uploadedUrl = await uploadProjectImage(file);
      onChange(uploadedUrl);
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : "Unable to upload image."
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="border border-black/10 bg-[var(--bg-default)]/45 p-4">
      <div className="flex items-center justify-between gap-2 mb-2">
        <label className="text-[12px] uppercase tracking-wider font-semibold text-[var(--heading-font-color)]">
          {label}
        </label>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowPresets((prev) => !prev)}
            className="text-[11px] uppercase tracking-wider text-[var(--primary-color)] hover:underline cursor-pointer bg-transparent border-0 p-0"
          >
            {showPresets ? "Hide Library" : "Studio Library"}
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={busy}
            className="inline-flex items-center gap-1 px-2.5 py-1 bg-[var(--bg-dark-1)] text-white text-[11px] uppercase tracking-wider hover:bg-[var(--primary-color)] transition-colors cursor-pointer border-0"
          >
            <Upload className="h-3 w-3" />
            <span>{busy ? "Uploading..." : "Upload"}</span>
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              void handleFile(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
        </div>
      </div>

      {value ? (
        <div className="relative overflow-hidden bg-[var(--bg-dark-1)] mb-3 group">
          <Image
            src={value}
            alt={label}
            width={600}
            height={300}
            className="w-full h-[150px] object-cover block"
          />
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label={`Clear ${label}`}
            className="absolute top-2 right-2 p-1.5 bg-[var(--bg-dark-1)]/85 text-white hover:bg-red-700 transition-colors cursor-pointer border-0"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="w-full h-[110px] mb-3 border border-dashed border-black/25 flex flex-col items-center justify-center gap-1.5 text-[13px] text-[var(--body-font-color)] hover:border-[var(--primary-color)] hover:text-[var(--primary-color)] transition-colors cursor-pointer bg-transparent"
        >
          <ImagePlus className="h-5 w-5" />
          <span>Click to upload image (/uploads/projects)</span>
        </button>
      )}

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="/uploads/projects/... or /images/projects-wide/1.webp"
        className="w-full px-3 py-2 text-[13px] bg-white border border-black/15 text-[var(--heading-font-color)] outline-none focus:border-[var(--primary-color)]"
      />

      {uploadError && (
        <p className="mt-1.5 mb-0 text-[12px] text-red-700">{uploadError}</p>
      )}

      {hint && <p className="mt-1.5 mb-0 text-[12px] opacity-75">{hint}</p>}

      {showPresets && (
        <div className="mt-3 grid grid-cols-4 gap-2 pt-3 border-t border-black/10">
          {STUDIO_PRESET_IMAGES.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => {
                onChange(preset);
                setShowPresets(false);
              }}
              className={`overflow-hidden border p-0 cursor-pointer transition-all ${
                value === preset
                  ? "border-[var(--primary-color)] ring-1 ring-[var(--primary-color)]"
                  : "border-black/10 hover:border-[var(--primary-color)]"
              }`}
            >
              <Image
                src={preset}
                alt=""
                width={120}
                height={80}
                className="w-full h-[46px] object-cover block"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
