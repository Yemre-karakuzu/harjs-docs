import { View } from "react-native";
import { Select } from "@harjs/react-native-ui";

const OPTIONS = [
  { value: "s", text: "Small" },
  { value: "m", text: "Medium" },
];

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 16 }}>
      <Select label="Size" placeholder="Choose a size" options={OPTIONS} validation={{ text: "Choose a size." }} config={{ locale: "en" }} />
      <Select label="Disabled" options={OPTIONS} defaultValue={OPTIONS[1]} disabled />
    </View>
  );
}
