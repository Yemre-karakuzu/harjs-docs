import { Button, Icon, useNotification } from "@harjs/react-native-ui";

export default function Demo() {
  const notification = useNotification();

  return (
    <Button.Action accessibilityLabel="More actions">
      <Button icon={{ element: <Icon icon="Copy" /> }} onPress={() => notification.success("Copied")}>
        Copy
      </Button>
      <Button icon={{ element: <Icon icon="Export" /> }} onPress={() => notification.success("Shared")}>
        Share
      </Button>
      <Button color="red" icon={{ element: <Icon icon="Trash" /> }} onPress={() => notification.error("Deleted")}>
        Delete
      </Button>
    </Button.Action>
  );
}
