// import Lightbox from "yet-another-react-lightbox";
// import "yet-another-react-lightbox/styles.css";
// import "yet-another-react-lightbox/plugins/captions.css";
// import {Captions, Fullscreen, Thumbnails, Zoom } from "yet-another-react-lightbox/plugins";
// import "yet-another-react-lightbox/plugins/thumbnails.css";

// export default function ImageLightbox({ open, setOpen, images,index=0 }: any) {

//   // const imagesWithURL = images?.map((url)=>{
//   //   return {src: "/"+url,title:"",description:""}
//   // })

//   // console.log(imagesWithURL)

//   console.log(images)

//   return (
//     <div>

//       <Lightbox
//         plugins={[Captions,Fullscreen,Thumbnails,Zoom]}
//         open={open}
//         close={() => setOpen(false)}
//         index={index}           //For index of slice
//         slides={images.map(({ url, title, description }: any) => ({ src: url,title,description }))}
//         labels={{ Next: "Next slide", Previous: "Previous Slide" }}
//         styles={{
//           root: { backgroundColor: "black", opacity: "1" },
//           container: { backgroundColor: "transparent", zIndex: 12 },
//           slide: { zIndex: 123 },
//           captionsDescription:{textAlign:"center"}
//         }}

//       />
//     </div>
//   );
// }

"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

// ─── Types ────────────────────────────────────────────────────────────────────

interface ImageItem {
  url: string;
  title?: string;
  description?: string;
}

interface ImageLightboxProps {
  open: boolean;
  setOpen: (val: boolean) => void;
  images: ImageItem[];
  index?: number;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const MIN_ZOOM = 1;
const MAX_ZOOM = 4;
const ZOOM_STEP = 0.5;
const THUMB_SIZE = 72;

// ─── Component ────────────────────────────────────────────────────────────────

export default function ImageLightbox({
  open,
  setOpen,
  images,
  index = 0,
}: ImageLightboxProps) {
  // ── Derived slides (same transform as original) ──────────────────────────
  const slides = images.map(({ url, title, description }) => ({
    src: url,
    title,
    description,
  }));

  // ── State ────────────────────────────────────────────────────────────────
  const [current, setCurrent] = useState(index);
  const [zoom, setZoom] = useState(MIN_ZOOM);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const thumbRailRef = useRef<HTMLDivElement>(null);
  const panStart = useRef<{ x: number; y: number } | null>(null);
  const panOrigin = useRef({ x: 0, y: 0 });

  // ── Sync index on open ───────────────────────────────────────────────────
  useEffect(() => {
    if (open) {
      setCurrent(index);
      setZoom(MIN_ZOOM);
      setPanOffset({ x: 0, y: 0 });
    }
  }, [open, index]);

  // ── Reset zoom/pan on slide change ───────────────────────────────────────
  useEffect(() => {
    setZoom(MIN_ZOOM);
    setPanOffset({ x: 0, y: 0 });
  }, [current]);

  // ── Scroll active thumb into view ────────────────────────────────────────
  useEffect(() => {
    const rail = thumbRailRef.current;
    if (!rail) return;
    (rail.children[current] as HTMLElement | undefined)?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  }, [current]);

  // ── Keyboard ─────────────────────────────────────────────────────────────
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goNext();
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "Escape") setOpen(false);
      else if (e.key === "+" || e.key === "=") zoomIn();
      else if (e.key === "-") zoomOut();
      else if (e.key === "f" || e.key === "F") toggleFullscreen();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, current, zoom]);

  // ── Fullscreen listener ───────────────────────────────────────────────────
  useEffect(() => {
    const onChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  // ── Navigation ───────────────────────────────────────────────────────────
  const goNext = useCallback(
    () => setCurrent((c) => (c + 1) % slides.length),
    [slides.length]
  );
  const goPrev = useCallback(
    () => setCurrent((c) => (c - 1 + slides.length) % slides.length),
    [slides.length]
  );

  // ── Zoom ─────────────────────────────────────────────────────────────────
  const zoomIn = () => setZoom((z) => Math.min(z + ZOOM_STEP, MAX_ZOOM));
  const zoomOut = () =>
    setZoom((z) => {
      const next = Math.max(z - ZOOM_STEP, MIN_ZOOM);
      if (next === MIN_ZOOM) setPanOffset({ x: 0, y: 0 });
      return next;
    });

  // ── Wheel zoom (non-passive so preventDefault works) ─────────────────────
  // React attaches onWheel as a passive listener in modern browsers, which
  // means e.preventDefault() is silently ignored and you get the console
  // warning. The fix: attach the listener manually with { passive: false }.
  const slideRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = slideRef.current;
    if (!el) return;
    const handler = (e: WheelEvent) => {
      e.preventDefault();
      e.deltaY < 0 ? zoomIn() : zoomOut();
    };
    el.addEventListener("wheel", handler, { passive: false });
    return () => el.removeEventListener("wheel", handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zoom]); // re-bind when zoom changes so zoomIn/zoomOut close over latest value

  // ── Pan ──────────────────────────────────────────────────────────────────
  const startPan = (cx: number, cy: number) => {
    if (zoom <= MIN_ZOOM) return;
    setIsPanning(true);
    panStart.current = { x: cx, y: cy };
    panOrigin.current = { ...panOffset };
  };
  const movePan = (cx: number, cy: number) => {
    if (!isPanning || !panStart.current) return;
    setPanOffset({
      x: panOrigin.current.x + cx - panStart.current.x,
      y: panOrigin.current.y + cy - panStart.current.y,
    });
  };
  const endPan = () => {
    setIsPanning(false);
    panStart.current = null;
  };

  // ── Fullscreen ───────────────────────────────────────────────────────────
  const toggleFullscreen = async () => {
    if (!document.fullscreenElement) await rootRef.current?.requestFullscreen();
    else await document.exitFullscreen();
  };

  // ── Guard ────────────────────────────────────────────────────────────────
  if (!open || slides.length === 0) return null;
  const slide = slides[current];

  // ── Render ───────────────────────────────────────────────────────────────
  return (
    <div
      ref={rootRef}
      className="ilb-root"
      role="dialog"
      aria-modal="true"
      aria-label="Image lightbox"
    >
      {/* Backdrop */}
      <div className="ilb-backdrop" onClick={() => setOpen(false)} />

      {/* Container */}
      <div className="ilb-container">

        {/* ── Top-right controls ── */}
        <div className="ilb-top-right">
          <button
            className="ilb-icon-btn"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          >
            {isFullscreen ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
              </svg>
            )}
          </button>
          <button
            className="ilb-icon-btn"
            onClick={() => setOpen(false)}
            aria-label="Close"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* ── Zoom controls (top-left) ── */}
        <div className="ilb-zoom-bar">
          <button
            className="ilb-icon-btn"
            onClick={zoomIn}
            disabled={zoom >= MAX_ZOOM}
            aria-label="Zoom in"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <circle cx="11" cy="11" r="7" />
              <path d="M11 8v6M8 11h6M21 21l-4.35-4.35" />
            </svg>
          </button>
          <span className="ilb-zoom-pct">{Math.round(zoom * 100)}%</span>
          <button
            className="ilb-icon-btn"
            onClick={zoomOut}
            disabled={zoom <= MIN_ZOOM}
            aria-label="Zoom out"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <circle cx="11" cy="11" r="7" />
              <path d="M8 11h6M21 21l-4.35-4.35" />
            </svg>
          </button>
        </div>

        {/* ── Slide area ── */}
        <div
          ref={slideRef}
          className="ilb-slide"
          onMouseDown={(e) => startPan(e.clientX, e.clientY)}
          onMouseMove={(e) => movePan(e.clientX, e.clientY)}
          onMouseUp={endPan}
          onMouseLeave={endPan}
          onTouchStart={(e) => startPan(e.touches[0].clientX, e.touches[0].clientY)}
          onTouchMove={(e) => movePan(e.touches[0].clientX, e.touches[0].clientY)}
          onTouchEnd={endPan}
          style={{ cursor: zoom > 1 ? (isPanning ? "grabbing" : "grab") : "default" }}
        >
          {/* Prev arrow */}
          <button
            className="ilb-arrow ilb-arrow-prev"
            onClick={goPrev}
            aria-label="Previous Slide"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          {/* Image */}
          <div
            className="ilb-img-wrapper"
            style={{
              transform: `scale(${zoom}) translate(${panOffset.x / zoom}px, ${panOffset.y / zoom}px)`,
              transition: isPanning ? "none" : "transform 0.2s ease",
            }}
          >
            <Image
              src={slide.src}
              alt={slide.title ?? `Slide ${current + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, 85vw"
              style={{ objectFit: "contain" }}
              priority
              draggable={false}
            />
          </div>

          {/* Next arrow */}
          <button
            className="ilb-arrow ilb-arrow-next"
            onClick={goNext}
            aria-label="Next slide"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>

        {/* ── Captions ── */}
        {(slide.title || slide.description) && (
          <div className="ilb-captions">
            {slide.title && <p className="ilb-cap-title">{slide.title}</p>}
            {slide.description && (
              <p className="ilb-cap-desc">{slide.description}</p>
            )}
          </div>
        )}

        {/* ── Thumbnail rail ── */}
        <div className="ilb-thumbs" ref={thumbRailRef}>
          {slides.map((s, i) => (
            <button
              key={i}
              className={`ilb-thumb${i === current ? " ilb-thumb--active" : ""}`}
              onClick={() => setCurrent(i)}
              aria-label={`Go to slide ${i + 1}`}
            >
              <Image
                src={s.src}
                alt={s.title ?? `Thumbnail ${i + 1}`}
                width={THUMB_SIZE}
                height={THUMB_SIZE}
                style={{ objectFit: "cover", width: "100%", height: "100%" }}
              />
            </button>
          ))}
        </div>
      </div>

      {/* ── Scoped styles ── */}
      <style>{`
        /* Root overlay */
        .ilb-root {
          position: fixed;
          inset: 0;
          z-index: 9999;
        }

        /* Black backdrop */
        .ilb-backdrop {
          position: absolute;
          inset: 0;
          background: #000;
          opacity: 1;
        }

        /* Flex column that fills the screen */
        .ilb-container {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          height: 100%;
          width: 100%;
        }

        /* ── Top-right cluster (fullscreen + close) ── */
        .ilb-top-right {
          position: absolute;
          top: 12px;
          right: 12px;
          display: flex;
          gap: 6px;
          z-index: 20;
        }

        /* ── Zoom bar (top-left) ── */
        .ilb-zoom-bar {
          position: absolute;
          top: 12px;
          left: 12px;
          display: flex;
          align-items: center;
          gap: 4px;
          z-index: 20;
        }
        .ilb-zoom-pct {
          color: #ccc;
          font-size: 11px;
          font-family: monospace;
          min-width: 38px;
          text-align: center;
        }

        /* ── Icon button base ── */
        .ilb-icon-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          padding: 7px;
          background: rgba(255,255,255,0.1);
          border: none;
          border-radius: 6px;
          color: #fff;
          cursor: pointer;
          transition: background 0.15s;
        }
        .ilb-icon-btn svg { width: 100%; height: 100%; }
        .ilb-icon-btn:hover { background: rgba(255,255,255,0.22); }
        .ilb-icon-btn:disabled { opacity: 0.3; cursor: default; }

        /* ── Slide area ── */
        .ilb-slide {
          position: relative;
          flex: 1;
          overflow: hidden;
        }

        .ilb-img-wrapper {
          position: absolute;
          inset: 0;
          transform-origin: center center;
        }

        /* ── Navigation arrows ── */
        .ilb-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 10;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 72px;
          padding: 8px;
          background: rgba(255,255,255,0.08);
          border: none;
          border-radius: 6px;
          color: #fff;
          cursor: pointer;
          transition: background 0.15s;
        }
        .ilb-arrow svg { width: 28px; height: 28px; }
        .ilb-arrow:hover { background: rgba(255,255,255,0.2); }
        .ilb-arrow-prev { left: 12px; }
        .ilb-arrow-next { right: 12px; }

        /* ── Captions ── */
        .ilb-captions {
          padding: 10px 80px;
          text-align: center;
          background: rgba(0,0,0,0.55);
          flex-shrink: 0;
        }
        .ilb-cap-title {
          margin: 0 0 3px;
          color: #fff;
          font-size: 14px;
          font-weight: 600;
        }
        .ilb-cap-desc {
          margin: 0;
          color: #aaa;
          font-size: 13px;
          text-align: center;
        }

        /* ── Thumbnail rail ── */
        .ilb-thumbs {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 6px;
          overflow-x: auto;
          padding: 8px 12px;
          flex-shrink: 0;
          scrollbar-width: thin;
          scrollbar-color: rgba(255,255,255,0.15) transparent;
        }
        .ilb-thumb {
          flex-shrink: 0;
          width: ${THUMB_SIZE}px;
          height: ${THUMB_SIZE}px;
          padding: 0;
          overflow: hidden;
          border: 2px solid transparent;
          border-radius: 4px;
          background: none;
          cursor: pointer;
          opacity: 0.5;
          transition: opacity 0.15s, border-color 0.15s;
        }
        .ilb-thumb:hover { opacity: 0.8; }
        .ilb-thumb--active {
          border-color: #fff;
          opacity: 1;
        }
      `}</style>
    </div>
  );
}