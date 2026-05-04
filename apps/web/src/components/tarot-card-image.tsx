"use client";

import Image from "next/image";

import {
  CARD_BACK_PUBLIC_PATH,
  getMajorArcanaPublicPath,
} from "@/src/lib/major-arcana-image";

export interface TarotCardImageProps {
  cardName: string;
  isReversed: boolean;
  showFace: boolean;
  priority?: boolean;
}

export function TarotCardImage({
  cardName,
  isReversed,
  showFace,
  priority = false,
}: TarotCardImageProps) {
  const resolvedPath =
    showFace === true ? getMajorArcanaPublicPath(cardName) : undefined;
  const src = resolvedPath ?? CARD_BACK_PUBLIC_PATH;

  const hasFaceAsset = resolvedPath != null;
  const alt =
    showFace === true && hasFaceAsset
      ? `${cardName}${isReversed ? ", перевёрнутая" : ""}`
      : "Рубашка карты Таро";

  return (
    <div
      className="relative aspect-[2/3] w-full max-w-[140px] overflow-hidden rounded-xl border border-zinc-300 bg-zinc-900/5 shadow-md motion-safe:transition-transform motion-safe:duration-300 dark:border-zinc-600"
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 640px) 30vw, 140px"
        className={`object-cover ${
          isReversed === true && showFace === true && hasFaceAsset
            ? "rotate-180"
            : ""
        }`}
      />
    </div>
  );
}
