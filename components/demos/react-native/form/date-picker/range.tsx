import { useState } from "react";
import { View } from "react-native";
import { DatePicker } from "@harjs/react-native-ui";

export default function Demo() {
  const [range, setRange] = useState({ start: "2026-03-05", end: "2026-03-18" });

  return (
    <View style={{ width: "100%" }}>
      <DatePicker multiple label="Stay" value={range} onChange={setRange} config={{ locale: "en" }} />
    </View>
  );
}
