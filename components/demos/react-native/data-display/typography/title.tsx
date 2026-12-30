import { View } from "react-native";
import { Typography } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ gap: 12 }}>
      <Typography.Title size="2xl">2x large</Typography.Title>
      <Typography.Title size="xl">Extra large</Typography.Title>
      <Typography.Title size="lg">Large</Typography.Title>
      <Typography.Title size="md">Medium</Typography.Title>
      <Typography.Title size="sm">Small</Typography.Title>
      <Typography.Title size="xs">Extra small</Typography.Title>
    </View>
  );
}
