import { useState } from "react";
import { View } from "react-native";
import { Button, Drawer } from "@harjs/react-native-ui";

const PLACEMENTS = ["left", "right", "bottom"] as const;

export default function Demo() {
  const [open, setOpen] = useState(false);
  const [placement, setPlacement] = useState<(typeof PLACEMENTS)[number]>("left");

  return (
    <View style={{ alignItems: "center", gap: 12 }}>
      {PLACEMENTS.map((name) => (
        <Button
          key={name}
          variant="outlined"
          color="gray"
          onPress={() => {
            setPlacement(name);
            setOpen(true);
          }}
        >
          {`From ${name}`}
        </Button>
      ))}
      <Drawer
        open={{ get: open, set: setOpen }}
        placement={placement}
        size="3xl"
        title="Menu"
        config={{ locale: "en" }}
      >
        Swipe back toward the edge to close.
      </Drawer>
    </View>
  );
}
