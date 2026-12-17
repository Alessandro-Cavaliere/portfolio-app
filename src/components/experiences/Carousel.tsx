import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface ImageCarouselProps {
  images: string[];
}

/**
 * Tap/click the image (or use the arrows and dots) to go to the next one.
 * A pulsing "Tap" badge is shown until the first interaction so it is obvious
 * that the images are not swipe-based but tap-based.
 */
export default function ImageCarousel({ images }: ImageCarouselProps) {
  const [index, setIndex] = useState(0);
  const [touched, setTouched] = useState(false);

  const go = (next: number) => {
    setTouched(true);
    setIndex((next + images.length) % images.length);
  };

  return (
    <div className="carousel">
      <AnimatePresence mode="wait">
        <motion.img
          key={images[index]}
          src={images[index]}
          alt={`Slide ${index + 1} of ${images.length}`}
          onClick={() => go(index + 1)}
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -60 }}
          transition={{ duration: 0.4 }}
          loading="lazy"
          decoding="async"
          data-cursor
        />
      </AnimatePresence>

      <button type="button" className="carousel__arrow carousel__arrow--prev" aria-label="Previous image" onClick={() => go(index - 1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
      </button>
      <button type="button" className="carousel__arrow carousel__arrow--next" aria-label="Next image" onClick={() => go(index + 1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
      </button>

      <span className="carousel__count" aria-hidden="true">
        {index + 1} / {images.length}
      </span>

      {!touched && (
        <span className="carousel__hint" aria-hidden="true">
          <i />
          Tap to see next
        </span>
      )}

      <div className="carousel__dots">
        {images.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Show image ${i + 1}`}
            className={i === index ? "is-active" : ""}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </div>
  );
}
