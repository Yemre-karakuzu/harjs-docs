import { View } from "react-native";
import { Checkbox, Icon } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 12 }}>
      <Checkbox.Card title="Analytics" description="Usage reports of your team" defaultChecked />
      <Checkbox.Card title="Backups" description="Daily copies" icon={<Icon icon="Download" />} />
      <Checkbox.Card title="Audit log" description="Not in this plan" disabled />
    </View>
  );
}
