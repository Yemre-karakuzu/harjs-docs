import { View } from "react-native";
import { Select } from "@harjs/react-native-ui";

const SIZES = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;
const OPTIONS = [
  { value: "tr", text: "Turkish" },
  { value: "en", text: "English" },
];

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 12 }}>
      {SIZES.map((size) => (
        <Select key={size} size={size} placeholder={`Size ${size}`} options={OPTIONS} config={{ search: false, locale: "en" }} />
      ))}
    </View>
  );
}
