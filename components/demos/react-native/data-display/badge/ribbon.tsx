import { View } from "react-native";
import { Badge, Card } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 20, paddingHorizontal: 8 }}>
      <Badge.Ribbon text="Popular" color="primary">
        <Card title="Team">Up to 20 people.</Card>
      </Badge.Ribbon>
      <Badge.Ribbon text="Sold out" placement="start">
        <Card title="Workshop" style={{ paddingTop: 20 }}>Starts on Monday.</Card>
      </Badge.Ribbon>
    </View>
  );
}
