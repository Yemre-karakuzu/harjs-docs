import { useState, type ComponentProps } from "react";
import { View } from "react-native";
import { Upload } from "@harjs/react-native-ui";

type Files = ComponentProps<typeof Upload>["files"];

const pick = async () => ({ uri: "file:///archive.zip", name: "archive.zip", size: 4_000 });

export default function Demo() {
  const [files, setFiles] = useState<Files>([
    { uri: "file:///contract.pdf", name: "contract.pdf", size: 640_000 },
    { uri: "file:///scan.pdf", name: "scan.pdf", size: 9_000_000 },
  ]);

  return (
    <View style={{ width: "100%" }}>
      <Upload
        multiple
        text="Add PDF"
        files={files}
        allowedTypes={["application/pdf"]}
        maxSize={5}
        onPick={pick}
        onChange={(_formData, next) => setFiles(next)}
        config={{ locale: "en" }}
      />
    </View>
  );
}
