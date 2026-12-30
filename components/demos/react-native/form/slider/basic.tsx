import { View } from "react-native";
import { Slider } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <Slider label="Volume" defaultValue={40} config={{ showValue: true, locale: "en" }} />
    </View>
  );
}
