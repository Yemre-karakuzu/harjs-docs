import { View } from "react-native";
import { Chip } from "@harjs/react-native-ui";

const SIZES = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;

export default function Demo() {
  return (
    <View style={{ alignItems: "center", gap: 8 }}>
      {SIZES.map((size) => (
        <Chip key={size} size={size} text={`Size ${size}`} />
      ))}
    </View>
  );
}
