import { useState } from "react";
import { Button, Input, Modal } from "@harjs/react-native-ui";

export default function Demo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onPress={() => setOpen(true)}>Write a note</Button>
      <Modal
        open={{ get: open, set: setOpen }}
        size="full"
        title="New note"
        footer={<Button onPress={() => setOpen(false)}>Done</Button>}
        config={{ locale: "en" }}
      >
        <Input.Textarea label="Note" rows={6} />
      </Modal>
    </>
  );
}
