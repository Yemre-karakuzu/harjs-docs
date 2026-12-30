import { View } from "react-native";
import { Tabs } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <Tabs
        orientation="vertical"
        tabs={[
          { title: "Profile", content: "Name, photo and language." },
          { title: "Security", content: "Password and devices." },
        ]}
      />
    </View>
  );
}
