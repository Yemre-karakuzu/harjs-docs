import { View } from "react-native";
import { Divider } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <Divider>Solid</Divider>
      <Divider variant="dashed">Dashed</Divider>
      <Divider variant="fade">Fade</Divider>
    </View>
  );
}
