import * as React from "react";
import type { ComponentType } from "react";

/** `compileNative` çıktısını çalıştırır; örnekler yalnız `modules` içindeki paketleri import edebilir. */
export function evaluateNative(code: string, modules: Record<string, unknown>): ComponentType {
  const exports: { default?: ComponentType } = {};
  const require = (id: string) => {
    if (id === "react") return React;
    if (id in modules) return modules[id];
    throw new Error(`Cannot import "${id}" in this example.`);
  };

  // JSX klasik biçimde derlenir; örnekler React'i import etmek zorunda kalmasın diye dışarıdan verilir
  new Function("require", "exports", "React", code)(require, exports, React);
  if (!exports.default) throw new Error("This example does not export a component.");
  return exports.default;
}
