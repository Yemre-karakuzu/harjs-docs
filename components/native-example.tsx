import fs from "node:fs";
import path from "node:path";
import { ExampleView } from "@/components/example-view";
import { NativePreview } from "@/components/native-preview";
import { compileNative } from "@/lib/native/compile";
import { navigation } from "@/lib/navigation";

const DEMOS_DIR = path.join(process.cwd(), "components/demos/react-native");

/** `form/button/sizes` → "Button"; telefonun ekran başlığında görünür. */
function screenTitle(file: string) {
  const slug = `components/${file.split("/").slice(0, 2).join("/")}`;
  return navigation.flatMap((item) => (item.type === "group" ? item.items : [])).find((item) => item.slug === slug)
    ?.title;
}

export function NativeExample({ file }: { file: string }) {
  // variables
  const title = screenTitle(file);
  const source = fs.readFileSync(path.join(DEMOS_DIR, `${file}.tsx`), "utf8").trim();

  return (
    <ExampleView code={source} name={title} framework="react-native">
      <NativePreview code={compileNative(source)} title={title} />
    </ExampleView>
  );
}

NativeExample.displayName = "NativeExample";
