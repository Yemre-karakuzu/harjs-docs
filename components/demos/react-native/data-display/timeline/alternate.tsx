import { View } from "react-native";
import { Timeline } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <Timeline config={{ side: "alternate" }}>
        <Timeline.Item title="2024" description="First sketch" />
        <Timeline.Item title="2025" description="Web release" />
        <Timeline.Item title="2026" description="Mobile release" />
      </Timeline>
    </View>
  );
}
