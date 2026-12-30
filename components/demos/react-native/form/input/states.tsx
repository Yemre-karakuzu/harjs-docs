import { useState } from "react";
import { View } from "react-native";
import { Input } from "@harjs/react-native-ui";

export default function Demo() {
  const [email, setEmail] = useState("ada@");
  const valid = /^\S+@\S+\.\S+$/.test(email);

  return (
    <View style={{ width: "100%", gap: 16 }}>
      <Input
        type="email"
        label="Email"
        value={email}
        onChangeText={setEmail}
        validation={{ text: valid ? undefined : "Enter a valid email address." }}
      />
      <Input label="Team" defaultValue="Aurora" disabled />
    </View>
  );
}
