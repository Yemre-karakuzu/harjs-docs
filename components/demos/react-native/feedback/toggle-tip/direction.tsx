import { View } from "react-native";
import { Button, ToggleTip } from "@harjs/react-native-ui";

const DIRECTIONS = ["top", "right", "bottom", "left"] as const;

export default function Demo() {
  return (
    <View style={{ alignItems: "center", gap: 12 }}>
      {DIRECTIONS.map((direction) => (
        <ToggleTip key={direction} content={`Opens on the ${direction}`} config={{ direction, arrow: true, locale: "en" }}>
          <Button variant="outlined" color="gray">
            {direction}
          </Button>
        </ToggleTip>
      ))}
    </View>
  );
}
