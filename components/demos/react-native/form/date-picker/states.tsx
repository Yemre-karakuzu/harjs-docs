import { View } from "react-native";
import { DatePicker } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 16 }}>
      <DatePicker label="Birthday" validation={{ text: "Choose a date." }} config={{ locale: "en" }} />
      <DatePicker label="Disabled" defaultValue="2026-03-05" disabled config={{ locale: "en" }} />
    </View>
  );
}
