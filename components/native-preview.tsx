"use client";

import dynamic from "next/dynamic";
import { useContext } from "react";
import { PhoneFrame } from "@/components/ds/phone-frame";
import { PreviewThemeContext } from "@/components/ds/preview-theme";

const NativeRuntime = dynamic(() => import("@/lib/native/runtime"), { ssr: false });

/** Derlenmiş bir React Native örneğini telefon çerçevesi içinde çalıştırır. */
export function NativePreview({ code, title }: { code: string; title?: string }) {
  // hooks
  const theme = useContext(PreviewThemeContext);

  return (
    <PhoneFrame title={title}>
      <NativeRuntime code={code} theme={theme} />
    </PhoneFrame>
  );
}

NativePreview.displayName = "NativePreview";
