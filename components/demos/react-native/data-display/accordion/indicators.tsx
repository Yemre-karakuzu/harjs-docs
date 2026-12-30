import { View } from "react-native";
import { Accordion } from "@harjs/react-native-ui";

const INDICATORS = ["chevron", "plus", "plus-minus", "chevron-close"] as const;

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 16 }}>
      {INDICATORS.map((indicator) => (
        <Accordion
          key={indicator}
          config={{ indicator }}
          items={[{ key: indicator, title: indicator, content: "The indicator moves together with the content." }]}
        />
      ))}
    </View>
  );
}
