import { View } from "react-native";
import { Slider } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 20 }}>
      <Slider label="Disabled" disabled defaultValue={40} />
      <Slider label="Read only" readOnly defaultValue={60} />
      <Slider label="Guests" defaultValue={90} validation={{ text: "The hall holds 80 guests." }} />
    </View>
  );
}
