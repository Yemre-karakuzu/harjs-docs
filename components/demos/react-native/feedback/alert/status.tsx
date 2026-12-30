import { View } from "react-native";
import { Alert } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 12 }}>
      <Alert status="information" message="A new version is available." />
      <Alert status="success" message="Your changes are saved." />
      <Alert status="warning" message="Your trial ends in three days." />
      <Alert status="danger" message="The payment did not go through." />
    </View>
  );
}
