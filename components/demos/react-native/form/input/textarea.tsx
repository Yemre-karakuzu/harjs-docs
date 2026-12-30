import { View } from "react-native";
import { Input } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <Input.Textarea label="Note" placeholder="Write a note" rows={4} />
    </View>
  );
}
