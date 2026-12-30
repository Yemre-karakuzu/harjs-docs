"use client";

/**
 * Önizlemelerde `react-native` yerine bu dosya kullanılır (next.config.mjs). react-native-web'in tamamını verir;
 * yalnız pencereye bağlı parçalar tarayıcıyı değil telefon ekranını pencere sayar.
 */
import { useContext, useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { UIManager, useWindowDimensions as useBrowserDimensions } from "react-native-web";
import { PhoneScreenContext } from "@/components/ds/phone-screen";

export * from "react-native-web";

const measureInBrowser = UIManager.measureInWindow;
UIManager.measureInWindow = (node, callback) =>
  measureInBrowser(node, (x, y, width, height) => {
    const screen = node?.closest(".phone-screen")?.getBoundingClientRect();
    callback(x - (screen?.left ?? 0), y - (screen?.top ?? 0), width, height);
  });

export function useWindowDimensions() {
  // hooks
  const browser = useBrowserDimensions();
  const screen = useContext(PhoneScreenContext);

  return screen ? { ...browser, width: screen.clientWidth, height: screen.clientHeight } : browser;
}

type ModalProps = { visible?: boolean; onRequestClose?: () => void; children?: ReactNode };

function Layer({ screen, onRequestClose, children }: ModalProps & { screen: HTMLElement }) {
  // refs
  const _layer = useRef<HTMLDivElement>(null);
  const _onRequestClose = useRef(onRequestClose);

  // useEffects
  useEffect(() => {
    _onRequestClose.current = onRequestClose;
  });

  // Odak açılan pencereye geçer, arkadaki ekran devre dışı kalır; kapanınca ikisi de geri döner
  useEffect(() => {
    const previous = document.activeElement;
    const behind = [...screen.querySelectorAll<HTMLElement>(":scope > .phone-content, :scope > .phone-layer")].filter(
      (element) => element !== _layer.current && !element.inert,
    );
    behind.forEach((element) => (element.inert = true));
    _layer.current?.focus({ preventScroll: true });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || _layer.current?.inert) return;
      event.stopPropagation();
      _onRequestClose.current?.();
    };
    screen.addEventListener("keydown", handleKeyDown);

    return () => {
      screen.removeEventListener("keydown", handleKeyDown);
      behind.forEach((element) => (element.inert = false));
      if (previous instanceof HTMLElement) previous.focus({ preventScroll: true });
    };
  }, [screen]);

  return (
    <div ref={_layer} className="phone-layer" tabIndex={-1}>
      {children}
    </div>
  );
}

export function Modal({ visible = true, ...props }: ModalProps) {
  // hooks
  const screen = useContext(PhoneScreenContext);

  return visible && screen ? createPortal(<Layer {...props} screen={screen} />, screen) : null;
}

Modal.displayName = "Modal";
