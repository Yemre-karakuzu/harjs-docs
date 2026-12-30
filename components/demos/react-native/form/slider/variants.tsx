import { View } from "react-native";
import { Slider } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 20 }}>
      <Slider label="Outlined" defaultValue={40} />
      <Slider label="Filled" variant="filled" defaultValue={60} />
      <Slider label="Green" variant="filled" color="green" defaultValue={80} />
    </View>
  );
}
