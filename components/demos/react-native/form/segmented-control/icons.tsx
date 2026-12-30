import { View } from "react-native";
import { Icon, SegmentedControl } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ alignItems: "center", gap: 16 }}>
      <SegmentedControl
        accessibilityLabel="Password"
        options={[
          { value: "hidden", icon: <Icon icon="EyeSlash" />, label: "Hidden" },
          { value: "visible", icon: <Icon icon="Eye" />, label: "Visible" },
        ]}
      />
      <SegmentedControl
        accessibilityLabel="Direction"
        options={[
          { value: "left", icon: <Icon icon="ArrowLeft" />, accessibilityLabel: "Left" },
          { value: "up", icon: <Icon icon="ArrowUp" />, accessibilityLabel: "Up" },
          { value: "right", icon: <Icon icon="ArrowRight" />, accessibilityLabel: "Right" },
        ]}
      />
    </View>
  );
}
