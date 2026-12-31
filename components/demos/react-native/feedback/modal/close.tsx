import { useState } from "react";
import { Button, Modal } from "@harjs/react-native-ui";

export default function Demo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onPress={() => setOpen(true)}>Open draft</Button>
      <Modal
        open={{ get: open, set: setOpen }}
        title="Draft"
        disableCloseOnBackdrop
        disableCloseOnBack
        closePopover={{
          title: "Discard the draft?",
          message: "Your text is not saved.",
          onConfirm: (confirm) => {
            if (confirm) setOpen(false);
          },
          config: { buttons: { okay: "Discard", cancel: "Keep" } },
        }}
        config={{ locale: "en" }}
      >
        Press the close button: it asks before closing.
      </Modal>
    </>
  );
}
