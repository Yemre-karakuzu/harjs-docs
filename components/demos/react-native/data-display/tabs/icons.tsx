import { View } from "react-native";
import { Icon, Tabs } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <Tabs
        tabs={[
          { title: "Profile", icon: { element: <Icon icon="User" /> }, content: "Your name and photo." },
          { title: "Schedule", icon: { element: <Icon icon="Calendar" /> }, content: "Nothing planned today." },
          { title: "Files", icon: { element: <Icon icon="File" /> }, content: "", disabled: true },
        ]}
      />
    </View>
  );
}
