import { View } from "react-native";
import { Paper } from "@harjs/react-native-ui";

const LEVELS = [0, 2, 6, 12] as const;

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 24 }}>
      {LEVELS.map((elevation) => (
        <Paper key={elevation} elevation={elevation}>
          {`Elevation ${elevation}`}
        </Paper>
      ))}
    </View>
  );
}
