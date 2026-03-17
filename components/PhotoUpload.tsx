"use client";

import { useState, useCallback } from "react";
import Image from "next/image";

interface PhotoUploadProps {
  photos: string[];
  onChange: (photos: string[]) => void;
}

export default function PhotoUpload({ photos, onChange }: PhotoUploadProps) {
  const [uploading, setUploading] = useState(false);

  const handleFiles = useCallback(
    async (files: FileList) => {
      if (photos.length + files.length > 3) {
        alert("Maximum 3 photos allowed");
        return;
      }

      setUploading(true);
      const formData = new FormData();
      Array.from(files).forEach((f) => formData.append("files", f));

      try {
        const res = await fetch("/api/upload", { method: "POST", body: formData });
        const data = await res.json();
        if (data.paths) {
          onChange([...photos, ...data.paths]);
        }
      } catch {
        alert("Upload failed");
      } finally {
        setUploading(false);
      }
    },
    [photos, onChange]
  );

  const removePhoto = (index: number) => {
    onChange(photos.filter((_, i) => i !== index));
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Photos (max 3)
      </label>
      <div
        className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-orange-400 transition"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          if (e.dataTransfer.files.length) handleFiles(e.dataTransfer.files);
        }}
        onClick={() => {
          const input = document.createElement("input");
          input.type = "file";
          input.multiple = true;
          input.accept = "image/*";
          input.onchange = (e) => {
            const files = (e.target as HTMLInputElement).files;
            if (files) handleFiles(files);
          };
          input.click();
        }}
      >
        {uploading ? (
          <p className="text-gray-500">Uploading...</p>
        ) : (
          <p className="text-gray-500">
            Click or drag photos here ({3 - photos.length} remaining)
          </p>
        )}
      </div>
      {photos.length > 0 && (
        <div className="flex gap-3 mt-3">
          {photos.map((src, i) => (
            <div key={i} className="relative w-24 h-24">
              <Image
                src={src}
                alt={`Upload ${i + 1}`}
                fill
                className="object-cover rounded-lg"
              />
              <button
                type="button"
                onClick={() => removePhoto(i)}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center"
              >
                x
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
