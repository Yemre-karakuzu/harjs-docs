import { Icon, Timeline } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <Timeline variant="surface" size="lg">
      <Timeline.Item title="Created" indicator={<Icon icon="Add" />} />
      <Timeline.Item title="Second review" indicator="2" color="orange" />
      <Timeline.Item title="Approved" indicator={<Icon icon="Check" />} color="green" />
    </Timeline>
  );
}
