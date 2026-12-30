import { useState } from "react";
import { Radio } from "@harjs/react-native-ui";

export default function Demo() {
  const [plan, setPlan] = useState("team");

  return (
    <Radio.Group title="Plan" value={plan} onChange={setPlan}>
      <Radio value="free" label="Free" />
      <Radio value="team" label="Team" description="Up to 20 people" />
      <Radio value="custom" label="Custom" />
    </Radio.Group>
  );
}
