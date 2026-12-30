import { transform } from "sucrase";

/** Bir React Native örneğini, import'ları `require` ile çözülen düz JavaScript'e çevirir. */
export function compileNative(source: string): string {
  return transform(source, {
    transforms: ["typescript", "jsx", "imports"],
    jsxRuntime: "classic",
    production: true,
  }).code;
}
