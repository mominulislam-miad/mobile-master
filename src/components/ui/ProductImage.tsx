"use client";

import Image from "next/image";
import { Image as ImageIcon } from "lucide-react";
import { useState } from "react";

interface ProductImageProps {
  src?: string | null;
  alt: string;
  className: string;
  fallbackText?: string;
}

function isHttpsUrl(value?: string | null): value is string {
  if (!value) return false;
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

export function ProductImage({src,alt,className,fallbackText="Image unavailable"}:ProductImageProps){
  const [failedSource,setFailedSource]=useState<string|null>(null);
  const validSource=isHttpsUrl(src);

  return <div className={`relative overflow-hidden ${className}`}>
    {validSource&&failedSource!==src?(
      <Image src={src} alt={alt} fill unoptimized sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" onError={()=>setFailedSource(src)} className="object-contain" />
    ):(
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[var(--bg-page)] p-4 text-center text-[var(--text-secondary)]" role="img" aria-label={fallbackText}>
        <ImageIcon className="h-7 w-7" aria-hidden="true" />
        <span className="text-xs">{fallbackText}</span>
      </div>
    )}
  </div>;
}
