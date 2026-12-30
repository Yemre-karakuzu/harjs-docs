import { View } from "react-native";
import { Button } from "@harjs/react-native-ui";

const COLORS = [
  { color: "primary", label: "Brand" },
  { color: "gray", label: "Neutral" },
  { color: "red", label: "Danger" },
] as const;

export default function Demo() {
  return (
    <View style={{ gap: 20 }}>
      {(["filled", "outlined", "borderless", "surface-borderless"] as const).map((variant) => (
        <View key={variant} style={{ flexDirection: "row", gap: 8 }}>
          {COLORS.map(({ color, label }) => (
            <Button key={color} variant={variant} color={color}>
              {label}
            </Button>
          ))}
        </View>
      ))}
    </View>
  );
}
