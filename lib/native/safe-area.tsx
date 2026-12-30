"use client";

/** Önizlemelerde `react-native-safe-area-context` yerine geçer: payları telefon çerçevesine göre verir. */
import type { ReactNode } from "react";
import { View, type StyleProp, type ViewStyle } from "react-native";

// Durum çubuğunun (.phone-status) ve ana ekran çizgisinin (.phone-home) yüksekliği
const INSETS = { top: 48, right: 0, bottom: 20, left: 0 };

export const initialWindowMetrics = { frame: { x: 0, y: 0, width: 0, height: 0 }, insets: INSETS };

export const useSafeAreaInsets = () => INSETS;

export function SafeAreaProvider({ children, style }: { children?: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[{ flex: 1 }, style]}>{children}</View>;
}

SafeAreaProvider.displayName = "SafeAreaProvider";
