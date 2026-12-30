import { View } from "react-native";
import { Switch } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ gap: 16 }}>
      <Switch size="xs" label="Extra small" defaultChecked />
      <Switch size="sm" label="Small" defaultChecked />
      <Switch size="md" label="Medium" defaultChecked />
    </View>
  );
}
