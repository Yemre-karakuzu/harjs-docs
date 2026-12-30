import { View } from "react-native";
import { Checkbox } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ gap: 16 }}>
      <Checkbox label="Not available" disabled />
      <Checkbox label="Always on" disabled defaultChecked />
    </View>
  );
}
