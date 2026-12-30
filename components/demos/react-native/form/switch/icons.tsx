import { View } from "react-native";
import { Icon, Switch } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ gap: 16 }}>
      <Switch
        size="md"
        label="Sound"
        icon={{ checked: <Icon icon="Check" />, unchecked: <Icon icon="X" /> }}
        defaultChecked
      />
      <Switch size="md" label="Private" icon={{ checked: <Icon icon="EyeSlash" />, unchecked: <Icon icon="Eye" /> }} />
    </View>
  );
}
