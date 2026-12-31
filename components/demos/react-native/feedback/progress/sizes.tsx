import { View } from "react-native";
import { Progress } from "@harjs/react-native-ui";

const SIZES = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 20 }}>
      {SIZES.map((size) => (
        <Progress key={size} size={size} value={60} accessibilityLabel={`Size ${size}`} />
      ))}
    </View>
  );
}
