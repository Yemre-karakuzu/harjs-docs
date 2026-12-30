import { View } from "react-native";
import { Input } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 16 }}>
      <Input placeholder="First name" />
      <Input placeholder="Last name" defaultValue="Lovelace" />
    </View>
  );
}
