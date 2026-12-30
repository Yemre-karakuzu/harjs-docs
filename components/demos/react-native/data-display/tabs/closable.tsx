import { useState } from "react";
import { View } from "react-native";
import { Tabs } from "@harjs/react-native-ui";

export default function Demo() {
  const [files, setFiles] = useState(["App.tsx", "theme.ts", "index.ts"]);

  return (
    <View style={{ width: "100%" }}>
      <Tabs
        variant="folder"
        tabs={files.map((file) => ({ title: file, content: `Contents of ${file}`, config: { canBeClosed: true } }))}
        onClose={(closed) => setFiles((current) => current.filter((_, index) => index !== closed))}
        config={{ locale: "en" }}
      />
    </View>
  );
}
