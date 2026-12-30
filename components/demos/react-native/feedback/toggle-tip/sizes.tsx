import { View } from "react-native";
import { ToggleTip } from "@harjs/react-native-ui";

const SIZES = ["xs", "sm", "md", "lg"] as const;

export default function Demo() {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
      {SIZES.map((size) => (
        <ToggleTip key={size} size={size} content={`Size ${size}`} config={{ locale: "en" }} />
      ))}
    </View>
  );
}
