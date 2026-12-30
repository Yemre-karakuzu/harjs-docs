import { Button, useNotification } from "@harjs/react-native-ui";

export default function Demo() {
  const notification = useNotification();

  return (
    <Button onPress={() => notification.success("Saved", { message: "Your changes are live." })}>Save changes</Button>
  );
}
