import { View } from "react-native";
import { Radio } from "@harjs/react-native-ui";

const SIZES = ["xs", "sm", "md"] as const;

export default function Demo() {
  return (
    <View style={{ gap: 24 }}>
      {SIZES.map((size) => (
        <Radio.Group key={size} size={size} defaultValue="yes" orientation="horizontal" accessibilityLabel={size}>
          <Radio value="yes" label="Yes" />
          <Radio value="no" label="No" />
        </Radio.Group>
      ))}
    </View>
  );
}
