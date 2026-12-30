import { useState, type ComponentProps } from "react";
import { View } from "react-native";
import { Upload } from "@harjs/react-native-ui";

type Files = ComponentProps<typeof Upload>["files"];

const pick = async () => ({ uri: "file:///notes.txt", name: "notes.txt", size: 12_000 });

export default function Demo() {
  const [files, setFiles] = useState<Files>([
    { uri: "file:///report.pdf", name: "report.pdf", size: 1_240_000 },
    { uri: "file:///budget.xlsx", name: "budget.xlsx", size: 86_000 },
  ]);

  return (
    <View style={{ width: "100%" }}>
      <Upload
        multiple
        type="grid"
        text="Add file"
        files={files}
        onPick={pick}
        onChange={(_formData, next) => setFiles(next)}
        config={{ locale: "en" }}
      />
    </View>
  );
}
