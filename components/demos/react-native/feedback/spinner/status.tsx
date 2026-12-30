import { View } from "react-native";
import { Spinner } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ flexDirection: "row", gap: 16 }}>
      {(["primary", "secondary", "success", "warning", "danger", "information"] as const).map((status) => (
        <Spinner key={status} status={status} size="lg" />
      ))}
    </View>
  );
}
