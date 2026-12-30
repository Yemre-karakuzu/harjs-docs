import { View } from "react-native";
import { Button, useNotification } from "@harjs/react-native-ui";

const STATUSES = ["information", "success", "warning", "error"] as const;

export default function Demo() {
  const notification = useNotification();

  return (
    <View style={{ alignItems: "center", gap: 12 }}>
      {STATUSES.map((status) => (
        <Button
          key={status}
          variant="outlined"
          color="gray"
          onPress={() => notification[status](`Status: ${status}`, { message: "Swipe sideways to dismiss." })}
        >
          {status}
        </Button>
      ))}
    </View>
  );
}
