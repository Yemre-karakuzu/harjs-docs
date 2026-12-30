"use client";

import { createContext } from "react";

/** Telefon ekranının DOM elemanı; Modal gibi katmanlar sayfaya değil bu ekrana açılır. */
export const PhoneScreenContext = createContext<HTMLElement | null>(null);
