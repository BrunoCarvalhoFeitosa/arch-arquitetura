
"use client";

import React from "react";
import Lens from "@/components/ui/lens";

interface ImageZoomProps {
  children: React.ReactNode;
  zoom?: number;
}

const ImageZoom = ({
  children,
  zoom = 180,
}: ImageZoomProps) => {
  return (
    <div className="relative w-full h-full overflow-hidden">
      <Lens lensSize={zoom} zoomFactor={1.75}>
        {children}
      </Lens>
    </div>
  );
};

export default ImageZoom;
