import { View } from "react-native";
import { Timeline } from "@harjs/react-native-ui";

const VARIANTS = ["filled", "surface", "outlined", "borderless"] as const;

export default function Demo() {
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 24 }}>
      {VARIANTS.map((variant) => (
        <Timeline key={variant} variant={variant}>
          <Timeline.Item title={variant} indicator="1" />
          <Timeline.Item title="Next" indicator="2" />
        </Timeline>
      ))}
    </View>
  );
}
