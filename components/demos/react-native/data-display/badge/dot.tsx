import { View } from "react-native";
import { Avatar, Badge, Button } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 28 }}>
      <Badge dot>
        <Button variant="outlined" color="gray">
          Updates
        </Button>
      </Badge>
      <Badge dot status="success">
        <Avatar name="Grace Hopper" size="lg" />
      </Badge>
    </View>
  );
}
