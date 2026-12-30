import { View } from "react-native";
import { Avatar, Badge, Button } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 28 }}>
      <Badge count={5}>
        <Avatar name="Ada Lovelace" size="lg" />
      </Badge>
      <Badge count={120}>
        <Button variant="outlined" color="gray">
          Inbox
        </Button>
      </Badge>
    </View>
  );
}
