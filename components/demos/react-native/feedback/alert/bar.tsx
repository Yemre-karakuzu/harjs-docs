import { View } from "react-native";
import { Alert } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 12 }}>
      <Alert variant="outlined" status="warning" config={{ bar: true }} message="A line at the start." />
      <Alert variant="outlined" status="danger" config={{ bar: { side: "top", size: "4" } }} message="A line at the top." />
    </View>
  );
}
