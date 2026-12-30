import { useState } from "react";
import { Radio } from "@harjs/react-native-ui";

export default function Demo() {
  const [size, setSize] = useState("");

  return (
    <Radio.Group
      title="Size"
      value={size}
      onChange={setSize}
      validation={{ text: size ? undefined : "Choose a size." }}
    >
      <Radio value="s" label="Small" />
      <Radio value="m" label="Medium" />
      <Radio value="l" label="Large" />
    </Radio.Group>
  );
}
