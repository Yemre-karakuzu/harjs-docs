import { View } from "react-native";
import { Icon, Tabs } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <Tabs
        tabs={[
          { title: "Inbox", icon: { element: <Icon icon="Envelope" /> }, content: "Two unread messages." },
          { title: "Alerts", icon: { element: <Icon icon="Bell" /> }, content: "Nothing new." },
          { title: "Billing", icon: { element: <Icon icon="CreditCard" /> }, content: "", disabled: true },
        ]}
      />
    </View>
  );
}
