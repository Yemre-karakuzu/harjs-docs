import { View } from "react-native";
import { Progress } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 16 }}>
      <Progress type="circle" size="md" value={25} color="orange" accessibilityLabel="Design" />
      <Progress type="circle" size="lg" value={60} isVisibleValue accessibilityLabel="Build" />
      <Progress type="circle" size="xl" value={85} isVisibleValue color="green" accessibilityLabel="Tests" />
    </View>
  );
}
