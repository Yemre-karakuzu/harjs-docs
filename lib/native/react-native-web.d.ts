// react-native-web tip taşımaz; dışa açtığı adlar react-native ile aynıdır
declare module "react-native-web" {
  export * from "react-native";

  export const UIManager: {
    measureInWindow: (
      node: HTMLElement | null,
      callback: (x: number, y: number, width: number, height: number) => void,
    ) => void;
  };
}
