import { View } from "react-native";
import { Avatar } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
      <Avatar size="sm" name="Ada Lovelace" />
      <Avatar size="md" name="Ada Lovelace" />
      <Avatar size="lg" name="Ada Lovelace" />
    </View>
  );
}
