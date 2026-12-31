import { Button, Popover, useNotification } from "@harjs/react-native-ui";

export default function Demo() {
  const notification = useNotification();

  return (
    <Popover
      title="Archive this item?"
      message="You can restore it later."
      onConfirm={(confirm) => {
        if (confirm) notification.success("Archived");
      }}
      config={{ buttons: { okay: "Archive", cancel: "Cancel" } }}
    >
      <Button variant="outlined" color="gray">
        Archive
      </Button>
    </Popover>
  );
}
