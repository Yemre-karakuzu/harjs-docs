import { View } from "react-native";
import { Skeleton } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ alignItems: "center", gap: 20 }}>
      <Skeleton />
      <Skeleton shape="circle" />
      <Skeleton shape="block" />
    </View>
  );
}
