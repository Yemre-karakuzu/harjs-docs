import { Pie } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <Pie
      title="Traffic"
      data={[
        { text: "Search", value: 520 },
        { text: "Direct", value: 310 },
        { text: "Social", value: 170 },
      ]}
    />
  );
}
