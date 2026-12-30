import { View } from "react-native";
import { Switch } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ gap: 16 }}>
      <Switch label="Off" disabled />
      <Switch label="On" disabled defaultChecked />
    </View>
  );
}
