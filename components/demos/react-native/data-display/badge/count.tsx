import { useState } from "react";
import { View } from "react-native";
import { Badge, Button } from "@harjs/react-native-ui";

export default function Demo() {
  const [count, setCount] = useState(8);

  return (
    <View style={{ alignItems: "center", gap: 20 }}>
      <Badge count={count} config={{ overflowCount: 9 }}>
        <Button variant="outlined" color="gray">
          Notifications
        </Button>
      </Badge>
      <View style={{ flexDirection: "row", gap: 8 }}>
        <Button size="sm" onPress={() => setCount((current) => current + 1)}>
          Add one
        </Button>
        <Button size="sm" variant="outlined" color="gray" onPress={() => setCount(0)}>
          Clear
        </Button>
      </View>
    </View>
  );
}
