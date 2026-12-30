import { View } from "react-native";
import { Slider } from "@harjs/react-native-ui";

const LEVELS = ["Low", "Medium", "High"];

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 28 }}>
      <Slider
        label="Brightness"
        defaultValue={50}
        config={{ step: 25, marks: [0, 25, 50, 75, 100].map((value) => ({ value, label: `${value}%` })), locale: "en" }}
      />
      <Slider
        label="Quality"
        defaultValue={1}
        config={{
          max: 2,
          format: (value) => LEVELS[value],
          marks: LEVELS.map((label, value) => ({ value, label })),
          locale: "en",
        }}
      />
    </View>
  );
}
