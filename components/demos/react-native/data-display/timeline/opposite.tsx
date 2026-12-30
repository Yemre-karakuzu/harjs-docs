import { Timeline } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <Timeline>
      <Timeline.Item opposite="09:00" title="Doors open" />
      <Timeline.Item opposite="10:30" title="Keynote" description="Main hall" />
      <Timeline.Item opposite="12:00" title="Lunch" />
    </Timeline>
  );
}
