import { useState } from "react";
import { View } from "react-native";
import { DatePicker } from "@harjs/react-native-ui";

export default function Demo() {
  const [date, setDate] = useState("2026-03-05");

  return (
    <View style={{ width: "100%" }}>
      <DatePicker label="Date" value={date} onChange={setDate} config={{ locale: "en" }} />
    </View>
  );
}
