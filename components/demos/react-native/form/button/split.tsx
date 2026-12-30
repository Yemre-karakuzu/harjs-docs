import { View } from "react-native";
import { Button, useNotification } from "@harjs/react-native-ui";

export default function Demo() {
  const notification = useNotification();

  return (
    <View style={{ alignItems: "center", gap: 12 }}>
      <Button.Split onPress={() => notification.success("Saved")} config={{ menuLabel: "More save options" }}>
        Save
        <Button onPress={() => notification.success("Saved as draft")}>Save as draft</Button>
        <Button onPress={() => notification.success("Saved and closed")}>Save and close</Button>
      </Button.Split>
      <Button.Split variant="filled" color="primary" config={{ menuLabel: "More publish options" }}>
        Publish
        <Button>Schedule</Button>
      </Button.Split>
    </View>
  );
}
