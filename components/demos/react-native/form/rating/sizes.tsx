import { View } from "react-native";
import { Rating } from "@harjs/react-native-ui";

const SIZES = ["xs", "sm", "md", "lg"] as const;

export default function Demo() {
  return (
    <View style={{ alignItems: "center", gap: 16 }}>
      {SIZES.map((size) => (
        <Rating key={size} size={size} defaultValue={4} color="yellow" config={{ locale: "en" }} />
      ))}
    </View>
  );
}
