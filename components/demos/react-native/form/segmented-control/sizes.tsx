import { View } from "react-native";
import { SegmentedControl } from "@harjs/react-native-ui";

const OPTIONS = [
  { value: "all", label: "All" },
  { value: "unread", label: "Unread" },
  { value: "archived", label: "Archived", disabled: true },
];

export default function Demo() {
  return (
    <View style={{ alignItems: "center", gap: 16 }}>
      <SegmentedControl size="sm" accessibilityLabel="Small" options={OPTIONS} />
      <SegmentedControl size="md" accessibilityLabel="Medium" options={OPTIONS} />
    </View>
  );
}
