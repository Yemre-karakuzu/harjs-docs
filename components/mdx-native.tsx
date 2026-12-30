/**
 * React Native sayfalarının MDX bileşenleri. Demolar kaydedilmez; MDX dosya yolunu verir:
 * `<Example file="form/button/basic" />` → `components/demos/react-native/form/button/basic.tsx`
 */
import { ICON_IMAGES } from "../node_modules/@harjs/react-native-ui/dist/assets/images/index.js";
import { IconGallery } from "@/components/ds/icon-gallery";
import { sharedMdxComponents } from "@/components/mdx-shared";
import { NativeExample } from "@/components/native-example";

// Paket yalnız bileşenlerin kullandığı ikonları taşır; listeyi dışa açmadığı için dosyasından alınır
const ICON_NAMES = Object.keys(ICON_IMAGES).sort() as (keyof typeof ICON_IMAGES)[];

export const nativeMdxComponents = {
  ...sharedMdxComponents,
  Example: NativeExample,
  IconGallery: () => <IconGallery names={ICON_NAMES} />,
};
