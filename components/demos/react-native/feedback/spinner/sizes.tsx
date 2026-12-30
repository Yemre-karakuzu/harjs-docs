import { View } from "react-native";
import { Spinner } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 16 }}>
      {(["xs", "sm", "md", "lg", "xl", "2xl"] as const).map((size) => (
        <Spinner key={size} size={size} />
      ))}
    </View>
  );
}
