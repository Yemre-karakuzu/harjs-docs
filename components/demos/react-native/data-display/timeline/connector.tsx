import { Timeline } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <Timeline config={{ connector: { last: true } }}>
      <Timeline.Item title="Paid" />
      <Timeline.Item title="Shipped" config={{ connector: { type: "dashed" } }} />
      <Timeline.Item title="Out for delivery" color="gray" config={{ connector: { type: "dotted" } }} />
    </Timeline>
  );
}
