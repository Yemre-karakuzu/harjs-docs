import { View } from "react-native";
import { Divider, Typography } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <Typography.Paragraph>Sign in with your work account.</Typography.Paragraph>
      <Divider>or</Divider>
      <Typography.Paragraph>Continue as a guest.</Typography.Paragraph>
    </View>
  );
}
