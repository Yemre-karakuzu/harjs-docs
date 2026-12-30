import { View } from "react-native";
import { Rating } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ gap: 20 }}>
      <Rating label="Disabled" disabled defaultValue={3} config={{ locale: "en" }} />
      <Rating label="Food" validation={{ text: "Give a score." }} config={{ locale: "en" }} />
    </View>
  );
}
