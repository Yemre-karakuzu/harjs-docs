import { View } from "react-native";
import { Tabs } from "@harjs/react-native-ui";

const VARIANTS = ["underline", "pill", "segmented", "folder", "minimal"] as const;

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 20 }}>
      {VARIANTS.map((variant) => (
        <Tabs
          key={variant}
          variant={variant}
          tabs={[
            { title: "Profile", content: variant },
            { title: "Security", content: `${variant}, second tab` },
          ]}
        />
      ))}
    </View>
  );
}
