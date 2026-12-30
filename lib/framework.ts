export const FRAMEWORKS = ["react", "vue", "react-native"] as const;
export type Framework = (typeof FRAMEWORKS)[number];

export const FRAMEWORK_COOKIE = "harjs-framework";

export const FRAMEWORK_INFO: Record<
  Framework,
  { label: string; /** Dar ekranda seçicide görünen ad */ shortLabel?: string; package: string; github: string }
> = {
  react: {
    label: "React",
    package: "@harjs/react-ui",
    github: "https://github.com/kaancetin-f/harjs-design-react-ui",
  },
  vue: {
    label: "Vue",
    package: "@harjs/vue-ui",
    github: "https://github.com/kaancetin-f/harjs-design-vue-ui",
  },
  "react-native": {
    label: "React Native",
    shortLabel: "Native",
    package: "@harjs/react-native-ui",
    github: "https://github.com/kaancetin-f/harjs-design-react-native-ui",
  },
};

/** Geniş ekran ve fare için tasarlanan, React Native paketine alınmayan bileşenler. */
const NOT_ON_NATIVE = [
  "data-display/diagram",
  "data-display/dnd",
  "data-display/kanban-board",
  "data-display/tour",
  "data-display/transfer-list",
  "feedback/tooltip",
  "form/text-editor",
  "navigation/breadcrumb",
  "navigation/menu",
  "layout/layout",
  "layout/splitter",
  "charts/gantt",
].map((slug) => `components/${slug}`);

/** Sayfa bu framework'ün kapsamında mı? Kapsam dışındakiler menüde "Soon" olarak da görünmez. */
export const isInScope = (framework: Framework, slug: string) =>
  framework !== "react-native" || !NOT_ON_NATIVE.includes(slug);

/** `components/form/button` → `/docs/vue/components/form/button` */
export function docHref(framework: Framework, slug = "") {
  return slug ? `/docs/${framework}/${slug}` : `/docs/${framework}`;
}
