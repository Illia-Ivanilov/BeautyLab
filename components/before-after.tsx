"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { beforeAfter } from "@/data/gallery";

// Pointer drag on the frame for mouse/touch; the visually hidden range input gives keyboard and screen-reader support.
export default function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const frame = useRef<HTMLDivElement>(null);

  const move = (clientX: number) => {
    const r = frame.current!.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, Math.round(((clientX - r.left) / r.width) * 100))));
  };

  return (
    <div
      ref={frame}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        move(e.clientX);
      }}
      onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && move(e.clientX)}
      // pan-y keeps vertical page scroll working while a horizontal drag moves the handle.
      style={{ touchAction: "pan-y" }}
      className="relative mx-auto aspect-[4/5] w-full max-w-md cursor-ew-resize overflow-hidden bg-sand select-none"
    >
      <Image src={beforeAfter.after.src} alt={beforeAfter.after.alt} fill sizes="448px" draggable={false} className="photo-grade object-cover" />
      <Image
        src={beforeAfter.before.src}
        alt={beforeAfter.before.alt}
        fill
        sizes="448px"
        draggable={false}
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        className="photo-grade object-cover"
      />
      <span className="absolute top-3 left-3 bg-ivory/90 px-2 py-1 text-xs tracking-widest uppercase">До</span>
      <span className="absolute top-3 right-3 bg-ivory/90 px-2 py-1 text-xs tracking-widest uppercase">Після</span>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Порівняння до і після"
        aria-valuetext={`Показано ${pos}% фото до`}
        className="peer sr-only"
      />
      <div
        aria-hidden
        style={{ left: `${pos}%` }}
        className="pointer-events-none absolute inset-y-0 w-px -translate-x-1/2 bg-ivory peer-focus-visible:[&>span]:outline-2 peer-focus-visible:[&>span]:outline-offset-2 peer-focus-visible:[&>span]:outline-espresso"
      >
        <span className="absolute top-1/2 left-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ivory text-sm text-espresso shadow">
          ↔
        </span>
      </div>
    </div>
  );
}
