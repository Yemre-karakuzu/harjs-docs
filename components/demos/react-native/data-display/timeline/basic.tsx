import { Timeline } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <Timeline>
      <Timeline.Item title="Order placed" description="29 December, 14:05" />
      <Timeline.Item title="Packed" description="30 December, 09:20" />
      <Timeline.Item title="On the way" description="Arrives tomorrow" color="gray" />
    </Timeline>
  );
}
