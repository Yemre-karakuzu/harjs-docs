import { useState } from "react";
import { View } from "react-native";
import { Button, Icon, ToggleTip } from "@harjs/react-native-ui";

export default function Demo() {
  const [open, setOpen] = useState(false);

  return (
    <View style={{ alignItems: "center", gap: 16 }}>
      <ToggleTip
        content="Opened from the button below."
        open={{ get: open, set: setOpen }}
        config={{ icon: <Icon icon="Star-Fill" />, texts: { trigger: "About favorites" }, locale: "en" }}
      />
      <Button size="sm" onPress={() => setOpen(true)}>
        Show the tip
      </Button>
    </View>
  );
}
