import { View } from "react-native";
import { Input } from "@harjs/react-native-ui";

const SIZES = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 12 }}>
      {SIZES.map((size) => (
        <Input key={size} size={size} placeholder={`Size ${size}`} />
      ))}
    </View>
  );
}
