import tokens from "@/lib/tokens.json";

const ORANGE: Record<string, string> = tokens.primitive.color.orange;

const camel = (name: string) => name.replace(/-([a-z0-9])/g, (_, char: string) => char.toUpperCase());

/** "primary-500/8" → turuncu 500'ün %8'i */
function orange(ref: string) {
  const [name, alpha = "100"] = ref.split("/");
  const suffix = Math.round((Number(alpha) / 100) * 255)
    .toString(16)
    .padStart(2, "0");
  return `${ORANGE[name.replace("primary-", "")]}${suffix}`;
}

const brandOf = (index: 0 | 1) =>
  Object.fromEntries(
    Object.entries(tokens.semantic)
      .filter(([, pair]) => pair[index].startsWith("primary-"))
      .map(([name, pair]) => [camel(name.replace("color-", "")), orange(pair[index])]),
  );

/** brand.css ile aynı eşleme: primary tonuna bağlı her semantic renk aynı turuncu tonu alır. */
export const nativeBrand = { light: brandOf(0), dark: brandOf(1) };

/** Paketin temadan bağımsız Brand tonları ("primary-300" gibi) */
export const nativeBrandPalette = Object.fromEntries(
  Object.entries(ORANGE).map(([step, value]) => [`primary-${step}`, value]),
);
