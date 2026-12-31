import { Icon, Radio } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <Radio.Group defaultValue="standard" accessibilityLabel="Delivery" style={{ width: "100%" }}>
      <Radio.Card value="standard" title="Standard" description="3 to 5 days" icon={<Icon icon="Calendar" />} />
      <Radio.Card value="express" title="Express" description="Tomorrow" icon={<Icon icon="Clock" />} />
    </Radio.Group>
  );
}
