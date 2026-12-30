"use client";

import { useState, type ReactNode } from "react";
import { PhoneScreenContext } from "@/components/ds/phone-screen";

/** React Native örneklerini telefon ekranında gösterir: durum çubuğu, ekran başlığı ve ana ekran çizgisi. */
export function PhoneFrame({ title, children }: { title?: string; children: ReactNode }) {
  // states
  const [screen, setScreen] = useState<HTMLElement | null>(null);

  return (
    <div className="phone">
      <div ref={setScreen} className="phone-screen">
        <div className="phone-status" aria-hidden>
          <span>9:41</span>
          <span className="phone-island" />
          <StatusIcons />
        </div>
        {title ? (
          <div className="phone-title" aria-hidden>
            {title}
          </div>
        ) : null}
        <div className="phone-content">
          <PhoneScreenContext.Provider value={screen}>{children}</PhoneScreenContext.Provider>
        </div>
        <div className="phone-home" aria-hidden />
      </div>
    </div>
  );
}

PhoneFrame.displayName = "PhoneFrame";

function StatusIcons() {
  return (
    <svg width="58" height="12" viewBox="0 0 58 12" fill="currentColor">
      <rect x="0" y="8" width="3" height="4" rx="0.8" />
      <rect x="4.5" y="5.5" width="3" height="6.5" rx="0.8" />
      <rect x="9" y="3" width="3" height="9" rx="0.8" />
      <rect x="13.5" y="0" width="3" height="12" rx="0.8" />
      <rect x="30.5" y="0.5" width="23" height="11" rx="3.2" fill="none" stroke="currentColor" opacity="0.4" />
      <rect x="32" y="2" width="20" height="8" rx="2" />
      <path d="M55 4v4c.9-.3 1.5-1.1 1.5-2S55.9 4.3 55 4Z" opacity="0.5" />
    </svg>
  );
}
