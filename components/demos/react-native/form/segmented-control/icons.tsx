import { View } from "react-native";
import { Icon, SegmentedControl } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ alignItems: "center", gap: 16 }}>
      <SegmentedControl
        accessibilityLabel="Layout"
        options={[
          { value: "list", icon: <Icon icon="ListBullets" />, label: "List" },
          { value: "grid", icon: <Icon icon="SquaresFour" />, label: "Grid" },
        ]}
      />
      <SegmentedControl
        accessibilityLabel="Text alignment"
        options={[
          { value: "left", icon: <Icon icon="TextAlingLeft" />, accessibilityLabel: "Left" },
          { value: "center", icon: <Icon icon="TextAlingCenter" />, accessibilityLabel: "Center" },
          { value: "right", icon: <Icon icon="TextAlingRight" />, accessibilityLabel: "Right" },
        ]}
      />
    </View>
  );
}
