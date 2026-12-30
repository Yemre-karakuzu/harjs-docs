import { View } from "react-native";
import { Button, Input } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 16 }}>
      <Input placeholder="harjs.design">
        <Input.AddonBefore>https://</Input.AddonBefore>
      </Input>
      <Input placeholder="Discount code">
        <Input.AddonAfter>
          <Button color="gray">Apply</Button>
        </Input.AddonAfter>
      </Input>
    </View>
  );
}
