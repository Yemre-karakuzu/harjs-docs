import { View } from "react-native";
import { Slider } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ flexDirection: "row", gap: 40 }}>
      <Slider orientation="vertical" accessibilityLabel="Bass" defaultValue={30} />
      <Slider orientation="vertical" accessibilityLabel="Mid" defaultValue={60} />
      <Slider orientation="vertical" accessibilityLabel="Treble" defaultValue={45} />
    </View>
  );
}
