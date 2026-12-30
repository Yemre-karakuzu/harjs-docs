import { useState, type ComponentProps } from "react";
import { View } from "react-native";
import { Upload } from "@harjs/react-native-ui";

type UploadProps = ComponentProps<typeof Upload>;

const pick = async () => ({ uri: "file:///photo.jpg", name: `photo-${Date.now() % 1000}.jpg`, size: 482_000 });

// Stands in for a request that reports its progress
const upload: NonNullable<UploadProps["onRequest"]> = ({ onProgress, onSuccess }) => {
  let percent = 0;
  const timer = setInterval(() => {
    percent += 20;
    if (percent < 100) onProgress(percent);
    else {
      clearInterval(timer);
      onSuccess();
    }
  }, 400);
};

export default function Demo() {
  const [files, setFiles] = useState<UploadProps["files"]>([]);

  return (
    <View style={{ width: "100%" }}>
      <Upload
        multiple
        text="Upload a photo"
        files={files}
        onPick={pick}
        onRequest={upload}
        onChange={(_formData, next) => setFiles(next)}
        config={{ locale: "en" }}
      />
    </View>
  );
}
