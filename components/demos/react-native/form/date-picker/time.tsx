import { View } from "react-native";
import { DatePicker } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 16 }}>
      <DatePicker
        label="Date and time"
        defaultValue="2026-03-05T14:30"
        config={{ locale: "en", isClock: true, step: { minutes: 5 } }}
      />
      <DatePicker label="Time" defaultValue="09:00" config={{ locale: "en", isOnlyClock: true, step: { minutes: 15 } }} />
    </View>
  );
}
