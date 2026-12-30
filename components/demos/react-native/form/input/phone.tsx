import { useState } from "react";
import { View } from "react-native";
import { Input } from "@harjs/react-native-ui";

const CODES = [
  { value: "+90", text: "+90" },
  { value: "+1", text: "+1" },
  { value: "+49", text: "+49" },
];

export default function Demo() {
  const [code, setCode] = useState("+90");
  const [number, setNumber] = useState("5320000000");

  return (
    <View style={{ width: "100%" }}>
      <Input.Phone
        label="Phone"
        options={CODES}
        values={{ option: code, value: number }}
        onChangeText={setNumber}
        onSelected={(option) => setCode(String(option?.value ?? "+90"))}
        config={{ locale: "en" }}
      />
    </View>
  );
}
