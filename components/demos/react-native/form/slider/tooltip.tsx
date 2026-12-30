import { View } from "react-native";
import { Slider } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%", paddingTop: 24 }}>
      <Slider accessibilityLabel="Distance" defaultValue={12} config={{ max: 50, thumb: { tooltip: true }, locale: "en" }} />
    </View>
  );
}
