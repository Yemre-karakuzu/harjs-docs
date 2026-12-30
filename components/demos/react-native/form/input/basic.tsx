import { useState } from "react";
import { View } from "react-native";
import { Input } from "@harjs/react-native-ui";

export default function Demo() {
  const [name, setName] = useState("");

  return (
    <View style={{ width: "100%" }}>
      <Input label="Full name" placeholder="Ada Lovelace" required value={name} onChangeText={setName} />
    </View>
  );
}
