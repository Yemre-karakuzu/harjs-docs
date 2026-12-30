import { View } from "react-native";
import { Divider, Typography } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ flexDirection: "row", height: 24 }}>
      <Typography.Paragraph>Edit</Typography.Paragraph>
      <Divider orientation="vertical" />
      <Typography.Paragraph>Share</Typography.Paragraph>
      <Divider orientation="vertical" />
      <Typography.Paragraph>Delete</Typography.Paragraph>
    </View>
  );
}
