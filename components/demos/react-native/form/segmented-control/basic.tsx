import { useState } from "react";
import { SegmentedControl } from "@harjs/react-native-ui";

const PERIODS = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
];

export default function Demo() {
  const [period, setPeriod] = useState("week");

  return (
    <SegmentedControl
      style={{ width: "100%" }}
      accessibilityLabel="Period"
      options={PERIODS}
      value={period}
      onChange={setPeriod}
    />
  );
}
