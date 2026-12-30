import { View } from "react-native";
import { Button, Icon, useNotification } from "@harjs/react-native-ui";

export default function Demo() {
  const notification = useNotification();

  return (
    <View>
      <Button.Action config={{ locale: "en" }}>
        <Button icon={{ element: <Icon icon="Eye" /> }} onPress={() => notification.success("Opened")}>
          Preview
        </Button>
        <Button icon={{ element: <Icon icon="Upload" /> }} onPress={() => notification.success("Shared")}>
          Share
        </Button>
        <Button color="red" icon={{ element: <Icon icon="Trash" /> }} onPress={() => notification.error("Deleted")}>
          Delete
        </Button>
      </Button.Action>
    </View>
  );
}
