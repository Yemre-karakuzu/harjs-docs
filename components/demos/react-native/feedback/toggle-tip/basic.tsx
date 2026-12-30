import { View } from "react-native";
import { ToggleTip, Typography } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
      <Typography.Paragraph>Delivery fee</Typography.Paragraph>
      <ToggleTip content="Free for orders over $50." config={{ locale: "en" }} />
    </View>
  );
}
