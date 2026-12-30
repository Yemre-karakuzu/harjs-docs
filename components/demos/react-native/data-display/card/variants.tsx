import { View } from "react-native";
import { Card } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 12 }}>
      <Card title="Outlined">The default.</Card>
      <Card variant="surface" color="green" title="Surface">
        A light tint with a border.
      </Card>
      <Card variant="filled" color="blue" title="Filled">
        A solid background.
      </Card>
    </View>
  );
}
