import { View } from "react-native";
import { Checkbox } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ gap: 16 }}>
      <Checkbox size="xs" label="Extra small" defaultChecked />
      <Checkbox size="sm" label="Small" defaultChecked />
      <Checkbox size="md" label="Medium" defaultChecked />
    </View>
  );
}
