import { useState } from "react";
import { View } from "react-native";
import { Accordion } from "@harjs/react-native-ui";

export default function Demo() {
  const [open, setOpen] = useState(["profile"]);

  return (
    <View style={{ width: "100%" }}>
      <Accordion
        multiple={false}
        value={open}
        onChange={setOpen}
        items={[
          { key: "profile", title: "Profile", content: "Name, photo and language." },
          { key: "security", title: "Security", content: "Password and signed-in devices." },
          { key: "billing", title: "Billing", content: "", disabled: true },
        ]}
      />
    </View>
  );
}
