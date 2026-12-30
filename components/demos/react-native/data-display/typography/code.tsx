import { View } from "react-native";
import { Typography } from "@harjs/react-native-ui";

const SOURCE = `const total = items.length;

<Button onPress={save}>
  Save {total}
</Button>`;

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 16 }}>
      <Typography.Code code={SOURCE} />
      <View style={{ flexDirection: "row", gap: 6 }}>
        <Typography.Kbd>⌘</Typography.Kbd>
        <Typography.Kbd>K</Typography.Kbd>
      </View>
    </View>
  );
}
