import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { compileNative } from "./compile.ts";
import { evaluateNative } from "./evaluate.ts";

const DEMOS = new URL("../../components/demos/react-native/", import.meta.url);
const CONTENT = new URL("../../content/react-native/", import.meta.url);

const listFiles = (dir: URL, extension: string) =>
  readdirSync(dir, { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(extension))
    .map((file) => file.replaceAll("\\", "/"));

const demos = listFiles(DEMOS, ".tsx");
const pages = listFiles(CONTENT, ".mdx").map((file) => readFileSync(new URL(file, CONTENT), "utf8"));

// react-native Node'da çalışmadığı için burada yalnız derleme ve import'lar denenir; prop'ları tsc denetler.
for (const file of demos) {
  test(`${file} derlenir`, () => {
    const code = compileNative(readFileSync(new URL(file, DEMOS), "utf8"));
    assert.equal(typeof evaluateNative(code, { "react-native": {}, "@harjs/react-native-ui": {} }), "function");
  });
}

test("her örnek bir sayfada, her sayfa var olan örneği kullanır", () => {
  const used = pages.flatMap((page) => [...page.matchAll(/<Example file="([^"]+)"/g)].map((match) => match[1]));
  assert.deepEqual(used.sort(), demos.map((file) => file.replace(/\.tsx$/, "")).sort());
});

test("örnek dışı import açıklayıcı hata verir", () => {
  const code = compileNative('import x from "lodash";\nexport default function Demo() { return x; }');
  assert.throws(() => evaluateNative(code, {}), /Cannot import "lodash"/);
});
