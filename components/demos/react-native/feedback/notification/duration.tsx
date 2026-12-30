import { useRef } from "react";
import { View } from "react-native";
import { Button, useNotification } from "@harjs/react-native-ui";

export default function Demo() {
  const notification = useNotification();
  const _id = useRef<string>(undefined);

  return (
    <View style={{ alignItems: "center", gap: 12 }}>
      <Button
        onPress={() => {
          _id.current = notification.warning("You are offline", { message: "Stays until it is closed.", duration: 0 });
        }}
      >
        Show
      </Button>
      <Button
        variant="outlined"
        color="gray"
        onPress={() => {
          if (_id.current) notification.dismiss(_id.current);
        }}
      >
        Dismiss
      </Button>
    </View>
  );
}
