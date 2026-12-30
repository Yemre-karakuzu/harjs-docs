import { View } from "react-native";
import { Checkbox } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 24 }}>
      <Checkbox.Group title="Notifications">
        <Checkbox label="Email" description="Once a day" defaultChecked />
        <Checkbox label="Push" description="As they happen" />
      </Checkbox.Group>
      <Checkbox.Group title="Days" columns={2} color="green">
        <Checkbox label="Monday" defaultChecked />
        <Checkbox label="Tuesday" />
        <Checkbox label="Wednesday" />
        <Checkbox label="Thursday" />
      </Checkbox.Group>
    </View>
  );
}
