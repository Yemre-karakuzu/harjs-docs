import { View } from "react-native";
import { Avatar } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ flexDirection: "row", gap: 12 }}>
      <Avatar name="Ada Lovelace" config={{ locale: "en" }} />
      <Avatar name="Alan Turing" color="primary" config={{ locale: "en" }} />
      <Avatar config={{ locale: "en" }} />
    </View>
  );
}
