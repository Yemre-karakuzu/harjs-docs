import { View } from "react-native";
import { Alert } from "@harjs/react-native-ui";

const VARIANTS = ["surface", "outlined", "filled", "borderless"] as const;

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 12 }}>
      {VARIANTS.map((variant) => (
        <Alert key={variant} variant={variant} status="success" message={`Variant ${variant}`} />
      ))}
    </View>
  );
}
