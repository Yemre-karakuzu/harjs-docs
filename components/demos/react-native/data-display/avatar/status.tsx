import { View } from "react-native";
import { Avatar } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ flexDirection: "row", gap: 16 }}>
      <Avatar size="lg" name="Ada Lovelace" status="online" config={{ locale: "en" }} />
      <Avatar size="lg" name="Alan Turing" status="away" config={{ locale: "en" }} />
      <Avatar size="lg" name="Grace Hopper" status="busy" config={{ locale: "en" }} />
    </View>
  );
}
