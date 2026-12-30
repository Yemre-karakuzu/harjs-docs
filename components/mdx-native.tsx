/**
 * React Native sayfalarının MDX bileşenleri. Demolar kaydedilmez; MDX dosya yolunu verir:
 * `<Example file="form/button/basic" />` → `components/demos/react-native/form/button/basic.tsx`
 */
import { sharedMdxComponents } from "@/components/mdx-shared";
import { NativeExample } from "@/components/native-example";

export const nativeMdxComponents = {
  ...sharedMdxComponents,
  Example: NativeExample,
};
