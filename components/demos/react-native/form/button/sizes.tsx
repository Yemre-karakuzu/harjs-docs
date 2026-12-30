import { View } from "react-native";
import { Button } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ alignItems: "center", gap: 12 }}>
      <Button size="xs">Extra small</Button>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
      <Button size="xl">Extra large</Button>
      <Button size="2xl">2x large</Button>
    </View>
  );
}
