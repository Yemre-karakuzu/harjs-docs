import { View } from "react-native";
import { Switch } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ gap: 20 }}>
      <Switch label="Automatic updates" description="Installed over Wi-Fi at night" defaultChecked />
      <Switch label="Share usage data" description="Helps us find problems sooner" color="green" variant="surface" />
    </View>
  );
}
