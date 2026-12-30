import { useState } from "react";
import { Button, Modal } from "@harjs/react-native-ui";

export default function Demo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onPress={() => setOpen(true)}>Open modal</Button>
      <Modal
        open={{ get: open, set: setOpen }}
        title="Edit profile"
        description="Changes are visible to your team."
        footer={
          <>
            <Button variant="outlined" color="gray" onPress={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onPress={() => setOpen(false)}>Save</Button>
          </>
        }
        config={{ locale: "en" }}
      >
        Plain text children use the body style.
      </Modal>
    </>
  );
}
