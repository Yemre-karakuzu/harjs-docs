import { View } from "react-native";
import { Alert } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <Alert heading="Maintenance tonight" message="The service is offline between 02:00 and 03:00." />
    </View>
  );
}
