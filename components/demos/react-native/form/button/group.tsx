import { View } from "react-native";
import { Button } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ alignItems: "center", gap: 12 }}>
      <Button.Group accessibilityLabel="Period">
        <Button>Day</Button>
        <Button>Week</Button>
        <Button>Month</Button>
      </Button.Group>
      <Button.Group accessibilityLabel="Text size" size="sm" color="primary">
        <Button>Small</Button>
        <Button>Large</Button>
      </Button.Group>
    </View>
  );
}
