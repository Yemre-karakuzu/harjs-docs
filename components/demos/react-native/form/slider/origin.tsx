import { View } from "react-native";
import { Slider } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <Slider
        label="Balance"
        defaultValue={20}
        config={{ min: -50, max: 50, origin: "center", showValue: true, locale: "en" }}
      />
    </View>
  );
}
