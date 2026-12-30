import { View } from "react-native";
import { Avatar, Popover, Switch } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <Popover
      title="Ada Lovelace"
      content={
        <View style={{ gap: 12 }}>
          <Switch label="Show as online" defaultChecked />
          <Switch label="Mute messages" />
        </View>
      }
    >
      <Avatar size="lg" name="Ada Lovelace" />
    </Popover>
  );
}
