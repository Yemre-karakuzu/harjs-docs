import { Radio } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <Radio.Group title="Delivery" defaultValue="standard">
      <Radio value="standard" label="Standard" />
      <Radio value="express" label="Express" />
      <Radio value="pickup" label="Pick up in store" disabled />
    </Radio.Group>
  );
}
