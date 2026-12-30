import { useState } from "react";
import { Button, Drawer } from "@harjs/react-native-ui";

export default function Demo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onPress={() => setOpen(true)}>Open filters</Button>
      <Drawer open={{ get: open, set: setOpen }} placement="bottom" title="Filters" config={{ locale: "en" }}>
        Swipe down, tap outside or press the close button.
      </Drawer>
    </>
  );
}
