import { useState } from "react";
import { Button, Drawer } from "@harjs/react-native-ui";

export default function Demo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onPress={() => setOpen(true)}>Open settings</Button>
      <Drawer
        open={{ get: open, set: setOpen }}
        placement="bottom"
        title="Settings"
        tabs={[
          { title: "Account", content: "Name, photo and language." },
          { title: "Security", content: "Password and devices." },
        ]}
        config={{ locale: "en" }}
      />
    </>
  );
}
