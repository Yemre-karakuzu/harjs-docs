import { View } from "react-native";
import { Tabs } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <Tabs
        tabs={[
          { title: "Overview", content: "Three projects are active." },
          { title: "Activity", content: "Ada closed two tasks." },
          { title: "Files", content: "No files yet." },
        ]}
      />
    </View>
  );
}
