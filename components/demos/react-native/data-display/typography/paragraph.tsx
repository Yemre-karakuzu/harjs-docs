import { View } from "react-native";
import { Typography } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ gap: 12 }}>
      <Typography.Paragraph size="lg">Large text for introductions.</Typography.Paragraph>
      <Typography.Paragraph>Medium text for reading.</Typography.Paragraph>
      <Typography.Paragraph size="sm" color="gray">
        Small gray text for secondary details.
      </Typography.Paragraph>
      <Typography.Paragraph size="sm" color="red" fontWeight="600">
        Small bold text in a palette color.
      </Typography.Paragraph>
    </View>
  );
}
