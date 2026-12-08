"use client";

import { type RefObject } from "react";
import { type GridDimensions } from "@/hooks/use-transition-grid";

interface TransitionGridProps {
  overlayRef: RefObject<HTMLDivElement | null>;
  reducedCurtainRef: RefObject<HTMLDivElement | null>;
  labelRef: RefObject<HTMLDivElement | null>;
  grid: GridDimensions | null;
  projectTitle: string | null;
}

export function TransitionGrid({
  overlayRef,
  reducedCurtainRef,
  labelRef,
  grid,
  projectTitle,
}: TransitionGridProps) {
  const blocks: Array<{ row: number; col: number; key: string }> = [];

  if (grid) {
    for (let row = 0; row < grid.rows; row += 1) {
      for (let col = 0; col < grid.cols; col += 1) {
        blocks.push({ row, col, key: `${row}-${col}` });
      }
    }
  }

  return (
    <div
      ref={overlayRef}
      data-transition-overlay
      data-transition-state="idle"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[80] h-svh w-screen overflow-hidden"
    >
      {grid
        ? blocks.map(({ row, col, key }) => {
            const isOddRow = (row + 1) % 2 === 1;
            return (
              <div
                key={key}
                data-transition-block
                data-row={row}
                data-col={col}
                className="absolute bg-graphite will-change-transform"
                style={{
                  top: `calc((100% / ${grid.rows}) * ${row})`,
                  left: `calc((100% / ${grid.cols}) * ${col})`,
                  width: `calc(100% / ${grid.cols} + 1px)`,
                  height: `calc(100% / ${grid.rows} + 1px)`,
                  transformOrigin: isOddRow ? "left center" : "right center",
                  transform: "scaleX(0)",
                }}
              />
            );
          })
        : null}

      <div
        ref={reducedCurtainRef}
        data-transition-reduced-curtain
        className="pointer-events-none absolute inset-0 bg-graphite opacity-0 invisible"
      />

      <div
        ref={labelRef}
        data-transition-label
        className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 opacity-0 invisible"
      >
        {projectTitle ? (
          <span className="text-center font-secondary text-[clamp(1.75rem,4vw,3.25rem)] font-normal italic leading-tight tracking-[-0.01em] text-background">
            {projectTitle}
          </span>
        ) : null}
      </div>
    </div>
  );
}
