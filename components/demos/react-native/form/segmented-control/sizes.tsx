import { View } from "react-native";
import { SegmentedControl } from "@harjs/react-native-ui";

const OPTIONS = [
  { value: "all", label: "All" },
  { value: "unread", label: "Unread" },
  { value: "archived", label: "Archived", disabled: true },
];

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 16 }}>
      <SegmentedControl style={{ width: "100%" }} size="sm" accessibilityLabel="Small" options={OPTIONS} />
      <SegmentedControl style={{ width: "100%" }} size="md" accessibilityLabel="Medium" options={OPTIONS} />
    </View>
  );
}
