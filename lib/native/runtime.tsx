"use client";

/** React Native örneklerinin çalışma ortamı. Büyük olduğu için yalnız önizleme açılınca yüklenir. */
import { useMemo, type ReactNode } from "react";
import * as ReactNative from "react-native";
import * as NativeUI from "@harjs/react-native-ui";
import { HarContext, HarProvider } from "@harjs/react-native-ui/config";
import { evaluateNative } from "@/lib/native/evaluate";
import { nativeBrand, nativeBrandPalette } from "@/lib/native/brand";
// Paket paleti dışa açmıyor; yalnız docs'un Brand rengi için dosyasından alınır
import { palette } from "../../node_modules/@harjs/react-native-ui/dist/assets/tokens/primitives.js";

// Telefon çerçevesindeki durum çubuğunun (.phone-status) ve ana ekran çizgisinin (.phone-home) yüksekliği
const INSETS = { top: 48, bottom: 20 };

const MODULES = { "react-native": ReactNative, "@harjs/react-native-ui": NativeUI };

Object.assign(palette, nativeBrandPalette);

// brand.css'in karşılığı: Brand rengi docs'ta turuncudur, paketin varsayılanı değişmez
function DocsBrand({ children }: { children: ReactNode }) {
  const theme = NativeUI.useTheme();
  const branded = useMemo(() => ({ ...theme, color: { ...theme.color, ...nativeBrand[theme.mode] } }), [theme]);

  return <HarContext.Provider value={branded}>{children}</HarContext.Provider>;
}

export default function NativeRuntime({ code, theme }: { code: string; theme: "light" | "dark" }) {
  const Demo = useMemo(() => evaluateNative(code, MODULES), [code]);

  return (
    <HarProvider theme={theme} insets={INSETS}>
      <DocsBrand>
        <NativeUI.LoadingProvider locale="en">
          <NativeUI.NotificationProvider locale="en">
            <Demo />
          </NativeUI.NotificationProvider>
        </NativeUI.LoadingProvider>
      </DocsBrand>
    </HarProvider>
  );
}
