import { useState, type ComponentProps } from "react";
import { View } from "react-native";
import { Upload } from "@harjs/react-native-ui";

type Files = ComponentProps<typeof Upload>["files"];

const pick = async () => ({ uri: "file:///contract.pdf", name: "contract.pdf", size: 640_000 });

export default function Demo() {
  const [files, setFiles] = useState<Files>([]);

  return (
    <View style={{ width: "100%" }}>
      <Upload
        type="dropzone"
        text="Upload your documents"
        files={files}
        allowedTypes={["application/pdf", "image/png"]}
        maxSize={5}
        onPick={pick}
        onChange={(_formData, next) => setFiles(next)}
        config={{ locale: "en" }}
      />
    </View>
  );
}
