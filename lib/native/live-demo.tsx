/** Code sekmesinde düzenlenen React Native örneğini derler. Derleyici ilk düzenlemede yüklenir. */
import type { ComponentType } from "react";
import { NativePreview } from "@/components/native-preview";

export async function compileLiveNativeDemo(source: string): Promise<ComponentType> {
  const { compileNative } = await import("@/lib/native/compile");
  const code = compileNative(source);
  const LiveNativeDemo = () => <NativePreview code={code} />;
  return LiveNativeDemo;
}
