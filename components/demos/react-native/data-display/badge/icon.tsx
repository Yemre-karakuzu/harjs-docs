import { View } from "react-native";
import { Badge, Icon } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ flexDirection: "row", gap: 8 }}>
      <Badge status="success" text="Paid" icon={{ element: <Icon icon="CheckCircle" /> }} />
      <Badge status="warning" text="Late" icon={{ element: <Icon icon="Clock" /> }} />
      <Badge color="purple" text="New" icon={{ element: <Icon icon="Star-Fill" /> }} />
    </View>
  );
}
