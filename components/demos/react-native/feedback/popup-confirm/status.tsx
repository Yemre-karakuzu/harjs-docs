import { View } from "react-native";
import { Button, useConfirm } from "@harjs/react-native-ui";

const STATUSES = ["save", "success", "information", "warning", "error", "delete"] as const;

export default function Demo() {
  const confirm = useConfirm();

  return (
    <View style={{ alignItems: "center", gap: 8 }}>
      {STATUSES.map((status) => (
        <Button
          key={status}
          size="sm"
          variant="outlined"
          color="gray"
          onPress={() => confirm.ask({ title: `Status: ${status}`, message: "Do you want to continue?", status })}
        >
          {status}
        </Button>
      ))}
    </View>
  );
}
