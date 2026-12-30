import { View } from "react-native";
import { Button } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ alignItems: "center", gap: 12 }}>
      <Button border={{ radius: "0" }}>Square corners</Button>
      <Button border={{ radius: "4" }}>Default</Button>
      <Button border={{ radius: "12" }}>Rounded</Button>
      <Button border={{ radius: "full" }}>Capsule</Button>
    </View>
  );
}
