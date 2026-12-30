import { View } from "react-native";
import { Typography } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ gap: 8 }}>
      <Typography.Title size="xl">Good morning</Typography.Title>
      <Typography.Paragraph color="gray">You have three tasks due today and one message waiting.</Typography.Paragraph>
    </View>
  );
}
