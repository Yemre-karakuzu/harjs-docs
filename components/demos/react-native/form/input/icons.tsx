import { View } from "react-native";
import { Icon, Input, useNotification } from "@harjs/react-native-ui";

export default function Demo() {
  const notification = useNotification();

  return (
    <View style={{ width: "100%", gap: 16 }}>
      <Input placeholder="Email">
        <Input.Icon position="start">
          <Icon icon="Envelope" />
        </Input.Icon>
      </Input>
      <Input placeholder="Invite link" defaultValue="harjs.design/i/4f2">
        <Input.Icon
          position="end"
          accessibilityLabel="Copy the link"
          onPress={() => notification.success("Link copied")}
        >
          <Icon icon="Copy" />
        </Input.Icon>
      </Input>
    </View>
  );
}
