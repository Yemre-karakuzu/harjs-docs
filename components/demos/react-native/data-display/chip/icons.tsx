import { View } from "react-native";
import { Chip, Icon } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ alignItems: "center", gap: 8 }}>
      <Chip text="Verified" color="green" variant="surface" icon={{ element: <Icon icon="CheckCircle" /> }} />
      <Chip text="More" color="gray" icon={{ element: <Icon icon="ChevronDown" />, position: "end" }} />
      <Chip text="Square" color="blue" border={{ radius: "4" }} />
    </View>
  );
}
