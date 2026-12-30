import { useState } from "react";
import { View } from "react-native";
import { DatePicker } from "@harjs/react-native-ui";

export default function Demo() {
  const [start, setStart] = useState("2026-03-05");

  return (
    <View style={{ width: "100%", gap: 16 }}>
      <DatePicker label="Starts" value={start} onChange={setStart} config={{ locale: "en" }} />
      <DatePicker label="Due" min={start} config={{ locale: "en", isShortcutButtons: false }} />
    </View>
  );
}
