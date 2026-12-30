import { View } from "react-native";
import { Button, Icon } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ alignItems: "center", gap: 12 }}>
      <Button icon={{ element: <Icon icon="Add" /> }}>New item</Button>
      <Button variant="outlined" color="gray" icon={{ element: <Icon icon="ArrowRight" />, position: "end" }}>
        Continue
      </Button>
      <Button
        variant="surface-borderless"
        icon={{ element: <Icon icon="User" /> }}
        config={{ endIcon: <Icon icon="ArrowDown" /> }}
      >
        Account
      </Button>
    </View>
  );
}
