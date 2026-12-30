import { View } from "react-native";
import { Typography } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 16 }}>
      <Typography.Blockquote cite="Release notes">Small steps, shipped often.</Typography.Blockquote>
      <Typography.Blockquote color="blue" size="sm">
        A palette color tints the line and the background.
      </Typography.Blockquote>
    </View>
  );
}
