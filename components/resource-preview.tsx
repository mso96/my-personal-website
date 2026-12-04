"use client";

import { useEffect, useRef, useState } from "react";

type ResourcePreviewProps = {
  src: string;
  title: string;
  domain: string;
};

export function ResourcePreview({ src, title, domain }: ResourcePreviewProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  // The image can fail before hydration attaches onError, so check once on mount.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setFailed(true);
    }
  }, []);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={`${title} (${domain})`}
        className="flex h-full w-full flex-col items-center justify-center gap-1 px-6 text-center"
      >
        <span className="text-[15px] font-medium tracking-tight opacity-70">
          {title}
        </span>
        <span className="text-xs opacity-40">{domain}</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={imgRef}
      src={src}
      alt={`${title} website preview`}
      width={960}
      height={503}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.025]"
    />
  );
}
