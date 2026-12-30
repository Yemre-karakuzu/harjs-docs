import { View } from "react-native";
import { Chip } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ flexDirection: "row", gap: 8 }}>
      <Chip text="Design" />
      <Chip text="Mobile" variant="surface" color="purple" />
      <Chip text="Done" variant="filled" color="green" />
    </View>
  );
}
