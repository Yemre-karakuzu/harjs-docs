import { View } from "react-native";
import { Card } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 12 }}>
      <Card status="success" title="Deployed">
        Version 2.4 is live.
      </Card>
      <Card status="warning" title="Almost full">
        90% of the storage is used.
      </Card>
      <Card status="danger" title="Payment failed">
        Update the card on file.
      </Card>
    </View>
  );
}
