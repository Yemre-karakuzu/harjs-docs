import { View } from "react-native";
import { Button, useNotification } from "@harjs/react-native-ui";

// Stands in for a request
const upload = (fails: boolean) =>
  new Promise<string>((resolve, reject) =>
    setTimeout(() => (fails ? reject(new Error("No connection")) : resolve("photo.jpg")), 1500),
  );

export default function Demo() {
  const notification = useNotification();

  const start = (fails: boolean) =>
    notification
      .promise(upload(fails), {
        loading: "Uploading",
        success: (file) => ({ title: "Uploaded", message: file }),
        error: "Upload failed",
      })
      .catch(() => undefined);

  return (
    <View style={{ alignItems: "center", gap: 12 }}>
      <Button onPress={() => start(false)}>Upload</Button>
      <Button variant="outlined" color="gray" onPress={() => start(true)}>
        Upload and fail
      </Button>
    </View>
  );
}
