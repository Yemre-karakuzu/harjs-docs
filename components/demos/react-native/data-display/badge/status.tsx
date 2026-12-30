import { View } from "react-native";
import { Badge } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ gap: 12 }}>
      <Badge status="secondary" text="Draft" />
      <Badge status="information" text="Processing" />
      <Badge status="success" text="Paid" />
      <Badge status="warning" text="Pending" />
      <Badge status="danger" text="Failed" />
    </View>
  );
}
