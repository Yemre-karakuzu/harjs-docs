import { View } from "react-native";
import { Progress } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 28, paddingTop: 16 }}>
      {[20, 45, 70, 95].map((value) => (
        <Progress
          key={value}
          value={value}
          isVisibleValue
          config={{ autoColor: true }}
          accessibilityLabel="Storage"
        />
      ))}
    </View>
  );
}
