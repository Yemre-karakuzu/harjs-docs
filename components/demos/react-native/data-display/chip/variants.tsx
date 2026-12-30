import { View } from "react-native";
import { Chip } from "@harjs/react-native-ui";

const VARIANTS = ["outlined", "filled", "surface"] as const;
const COLORS = ["primary", "gray", "red", "blue", "green"] as const;

export default function Demo() {
  return (
    <View style={{ gap: 8 }}>
      {COLORS.map((color) => (
        <View key={color} style={{ flexDirection: "row", gap: 8 }}>
          {VARIANTS.map((variant) => (
            <Chip key={variant} text={variant} variant={variant} color={color} />
          ))}
        </View>
      ))}
    </View>
  );
}
