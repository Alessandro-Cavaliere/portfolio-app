/// <reference types="vite/client" />

/** Responsive images generated at build time by vite-imagetools (`?...&as=picture`). */
declare module '*&as=picture' {
  const picture: {
    sources: Record<string, string>
    img: { src: string; w: number; h: number }
  }
  export default picture
}
