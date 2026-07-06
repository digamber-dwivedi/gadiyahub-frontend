"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

interface ImageItem {
  img: string;
}

interface Image360ViewerProps {
  images: ImageItem[];
  brand?: string;
}

const BASE_URL =
  "https://gadiyadekho-media.s3.ap-south-1.amazonaws.com/Web-Media/Images/new-vehicle/";

const Image360Viewer: React.FC<Image360ViewerProps> = ({
  images = [],
  brand,
}) => {
  const [phase, setPhase] = useState<"idle" | "loading" | "ready">("idle");
  const containerRef = useRef<HTMLDivElement>(null);
  const fullscreenRef = useRef<HTMLDivElement>(null);

  const [frameIndex, setFrameIndex] = useState(0);
  const [startX, setStartX] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const autoRotateRef = useRef<NodeJS.Timeout | null>(null);
  const resumeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const totalFrames = images.length;

  // detect mobile
  useEffect(() => {
    const check = () => {
      setIsMobile(window.innerWidth < 768);
    };

    check();

    window.addEventListener("resize", check);

    return () => {
      window.removeEventListener("resize", check);
    };
  }, []);

  // preload images
  useEffect(() => {
    if (phase !== "loading" || totalFrames < 6) return;

    let loadedCount = 0;

    const onImageLoad = () => {
      loadedCount++;

      setProgress(Math.round((loadedCount / totalFrames) * 100));

      if (loadedCount === totalFrames) {
        setPhase("ready");
        setAutoRotate(true);
      }
    };

    images.forEach((item) => {
      const img = new Image();

      img.src = item.img;
      img.onload = onImageLoad;
      img.onerror = onImageLoad;
    });

    const timeout = setTimeout(() => {
      if (loadedCount > 0) {
        setPhase("ready");
        setAutoRotate(true);
      }
    }, 15000);

    return () => clearTimeout(timeout);
  }, [phase, images, totalFrames]);

  // auto rotate
  useEffect(() => {
    if (phase !== "ready" || !autoRotate) return;

    autoRotateRef.current = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % totalFrames);
    }, 800);

    return () => {
      if (autoRotateRef.current) {
        clearInterval(autoRotateRef.current);
        autoRotateRef.current = null;
      }
    };
  }, [phase, autoRotate, totalFrames]);

  const handleStart = useCallback(
    (clientX: number) => {
      if (phase !== "ready") return;

      setIsDragging(true);
      setStartX(clientX);
      setAutoRotate(false);

      if (resumeTimeoutRef.current) {
        clearTimeout(resumeTimeoutRef.current);
      }
    },
    [phase],
  );

  const handleMove = useCallback(
    (clientX: number) => {
      if (!isDragging || startX === null || phase !== "ready") return;

      const diff = clientX - startX;

      if (Math.abs(diff) < 5) return;

      const direction = diff > 0 ? -1 : 1;

      const framesToMove = Math.max(1, Math.floor(Math.abs(diff) / 10));

      setFrameIndex((prev) => {
        return (prev + direction * framesToMove + totalFrames) % totalFrames;
      });

      setStartX(clientX);

      if (resumeTimeoutRef.current) {
        clearTimeout(resumeTimeoutRef.current);
      }
    },
    [isDragging, startX, phase, totalFrames],
  );

  const handleEnd = useCallback(() => {
    setIsDragging(false);
    setStartX(null);

    resumeTimeoutRef.current = setTimeout(() => {
      setAutoRotate(true);
    }, 3000);
  }, []);

  const handleStartViewer = () => {
    setPhase("loading");
    setProgress(0);
  };

  // fullscreen
  const enterFullscreen = useCallback(async () => {
    setIsFullscreen(true);

    try {
      const screenOrientation = screen?.orientation as any;

      if (screenOrientation && typeof screenOrientation.lock === "function") {
        await screenOrientation.lock("landscape");
      }
    } catch {}

    try {
      if (fullscreenRef.current?.requestFullscreen) {
        await fullscreenRef.current.requestFullscreen();
      } else if ((fullscreenRef.current as any)?.webkitRequestFullscreen) {
        await (fullscreenRef.current as any).webkitRequestFullscreen();
      }
    } catch {}
  }, []);

  const exitFullscreen = useCallback(async () => {
    setIsFullscreen(false);

    try {
      const screenOrientation = screen?.orientation as any;

      if (screenOrientation && typeof screenOrientation.unlock === "function") {
        screenOrientation.unlock();
      }
    } catch {}

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if ((document as any).webkitFullscreenElement) {
        await (document as any).webkitExitFullscreen();
      }
    } catch {}
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      if (
        !document.fullscreenElement &&
        !(document as any).webkitFullscreenElement
      ) {
        setIsFullscreen(false);

        try {
          screen?.orientation?.unlock?.();
        } catch {}
      }
    };

    document.addEventListener("fullscreenchange", onFsChange);
    document.addEventListener("webkitfullscreenchange", onFsChange);

    return () => {
      document.removeEventListener("fullscreenchange", onFsChange);

      document.removeEventListener("webkitfullscreenchange", onFsChange);
    };
  }, []);

  if (totalFrames < 6) {
    return (
      <div className="p-6 text-center border border-dashed border-red-400 bg-red-50 rounded-xl max-w-md mx-auto">
        <p className="text-red-600 font-semibold text-base">
          At least 6 images are required for 360° view.
        </p>

        <p className="text-red-500 text-sm mt-1">
          Only {totalFrames} image
          {totalFrames !== 1 ? "s" : ""} provided.
        </p>
      </div>
    );
  }

  const viewerContent = (inFullscreen: boolean) => (
    <div
      className={`relative w-full h-full flex justify-center items-center ${
        isDragging ? "cursor-grabbing" : "cursor-grab"
      }`}
      onMouseDown={(e) => handleStart(e.clientX)}
      onMouseMove={(e) => handleMove(e.clientX)}
      onMouseUp={handleEnd}
      onMouseLeave={handleEnd}
      onTouchStart={(e) => handleStart(e.touches[0].clientX)}
      onTouchMove={(e) => handleMove(e.touches[0].clientX)}
      onTouchEnd={handleEnd}
      style={{ touchAction: "none" }}
    >
      {phase === "ready" && images[frameIndex] && (
        <img
          src={images[frameIndex].img}
          alt={`360 frame ${frameIndex + 1}`}
          className={
            inFullscreen
              ? "max-w-full max-h-full object-contain select-none pointer-events-none"
              : "w-full h-full object-contain select-none pointer-events-none"
          }
          draggable={false}
        />
      )}
    </div>
  );

  return (
    <>
      {/* main container */}
      <div
        ref={containerRef}
        className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden select-none rounded-md bg-gray-100"
      >
        {/* idle */}
        {phase === "idle" && images[0] && (
          <div className="relative w-full min-h-[300px] md:min-h-[500px] flex items-center justify-center overflow-hidden">
            <img
              src={images[0].img}
              alt="360 preview"
              className="absolute inset-0 w-full h-full object-contain opacity-40"
              style={{
                filter: "blur(6px) brightness(0.5)",
              }}
              draggable={false}
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/60" />

            <div className="relative z-10 flex flex-col items-center gap-5 px-4">
              {brand && (
                <h2 className="text-white text-xl md:text-2xl font-bold tracking-tight">
                  {brand}
                </h2>
              )}

              <button
                onClick={handleStartViewer}
                className={`
                  group relative flex items-center gap-3
                  px-7 py-3.5 rounded-full
                  bg-white text-gray-900
                  font-semibold text-base md:text-lg
                  shadow-lg shadow-white/10
                  hover:shadow-xl hover:shadow-white/20
                  hover:scale-105
                  active:scale-95
                  transition-all duration-200 ease-out
                `}
              >
                <span className="relative flex items-center justify-center w-8 h-8">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="w-6 h-6 text-gray-800 group-hover:text-blue-600 transition-colors"
                  >
                    <path
                      d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />

                    <path
                      d="M2 12h20"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />

                    <path
                      d="M12 2c2.5 2.5 4 5.5 4 10s-1.5 7.5-4 10"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />

                    <path
                      d="M12 2c-2.5 2.5-4 5.5-4 10s1.5 7.5 4 10"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>

                  <span
                    className={`
                      absolute inset-[-4px]
                      border-2 border-dashed
                      border-gray-300 rounded-full
                      group-hover:border-primary
                      transition-colors
                    `}
                    style={{
                      animation: "spin360 4s linear infinite",
                    }}
                  />
                </span>
                Start 360° View
              </button>

              <p className="text-gray-300 text-sm md:text-base font-medium">
                Drag or swipe to explore
              </p>
            </div>
          </div>
        )}

        {/* loading */}
        {/* loading */}
        {phase === "loading" && (
          <div className="relative w-full min-h-[300px] md:min-h-[500px] flex items-center justify-center">
            <div className="relative z-10 flex flex-col items-center gap-4 px-6">
              <div className="relative w-16 h-16">
                <svg className="w-full h-full" viewBox="0 0 64 64">
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    fill="none"
                    className="stroke-primary/20"
                    strokeWidth="4"
                  />

                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    fill="none"
                    className="stroke-primary"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={`${(progress / 100) * 175.9} 175.9`}
                    style={{
                      transform: "rotate(-90deg)",
                      transformOrigin: "center",
                    }}
                  />
                </svg>

                <span className="absolute inset-0 flex items-center justify-center text-primary text-sm font-bold">
                  {progress}%
                </span>
              </div>

              <p className="text-primary font-semibold">Loading 360° View</p>
            </div>
          </div>
        )}

        {/* ready */}
        {phase === "ready" && !isFullscreen && (
          <div className="relative w-full min-h-[300px] md:min-h-[500px] max-w-5xl mx-auto">
            {viewerContent(false)}

            {isMobile && (
              <button
                onClick={enterFullscreen}
                className={`
                  absolute top-3 right-3 z-20
                  p-2.5 rounded-lg
                  bg-black/50 backdrop-blur-sm
                  border border-white/20
                  text-white hover:bg-black/70
                  active:scale-90
                  transition-all duration-150
                `}
              >
                Full
              </button>
            )}
          </div>
        )}
      </div>

      {/* fullscreen */}
      {isFullscreen && phase === "ready" && (
        <div
          ref={fullscreenRef}
          className="fixed inset-0 z-[9999] bg-black flex items-center justify-center"
        >
          {viewerContent(true)}

          <button
            onClick={exitFullscreen}
            className={`
              absolute top-4 right-4 z-[10000]
              p-3 rounded-full
              bg-white/10 backdrop-blur-md
              border border-white/20
              text-white hover:bg-white/20
              active:scale-90
              transition-all duration-150
            `}
          >
            ✕
          </button>
        </div>
      )}

      <style jsx>{`
        @keyframes spin360 {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </>
  );
};

export default Image360Viewer;
