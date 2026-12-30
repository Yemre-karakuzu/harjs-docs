"use client";

import { createContext } from "react";

/** Önizleme temasını CSS değişkeni kullanmayan örneklere (React Native) taşır. */
export const PreviewThemeContext = createContext<"light" | "dark">("light");
