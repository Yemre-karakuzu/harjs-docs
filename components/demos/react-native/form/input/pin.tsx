import { useState } from "react";
import { View } from "react-native";
import { Input } from "@harjs/react-native-ui";

export default function Demo() {
  const [code, setCode] = useState("");

  return (
    <View style={{ width: "100%", gap: 20 }}>
      <Input.Pin label="Code from the SMS" character={6} value={code} onChangeText={setCode} />
      <Input.Pin label="PIN" character={4} defaultValue="1234" secureTextEntry />
    </View>
  );
}
