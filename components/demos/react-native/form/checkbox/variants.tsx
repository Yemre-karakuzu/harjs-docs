import { View } from "react-native";
import { Checkbox } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ gap: 16 }}>
      <Checkbox label="Filled" defaultChecked />
      <Checkbox label="Outlined" variant="outlined" color="green" defaultChecked />
      <Checkbox label="Surface" variant="surface" color="purple" defaultChecked />
    </View>
  );
}
