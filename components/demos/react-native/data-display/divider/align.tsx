import { View } from "react-native";
import { Divider } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <Divider align="start">Today</Divider>
      <Divider align="center">Yesterday</Divider>
      <Divider align="end">Last week</Divider>
    </View>
  );
}
