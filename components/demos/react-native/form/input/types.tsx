import { View } from "react-native";
import { Input } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 16 }}>
      <Input type="email" label="Email" placeholder="ada@example.com" />
      <Input type="password" label="Password" defaultValue="analytical" config={{ locale: "en" }} />
      <Input type="number" label="Guests" placeholder="2" />
    </View>
  );
}
