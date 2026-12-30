import { useState, type ComponentProps } from "react";
import { View } from "react-native";
import { Upload } from "@harjs/react-native-ui";

type Files = ComponentProps<typeof Upload>["files"];

// Stands in for a picker such as expo-document-picker
const pick = async () => ({ uri: "file:///report.pdf", name: `report-${Date.now() % 1000}.pdf`, size: 1_240_000 });

export default function Demo() {
  const [files, setFiles] = useState<Files>([]);

  return (
    <View style={{ width: "100%" }}>
      <Upload
        multiple
        text="Add file"
        files={files}
        onPick={pick}
        onChange={(_formData, next) => setFiles(next)}
        config={{ locale: "en" }}
      />
    </View>
  );
}
