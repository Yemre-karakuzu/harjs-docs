import { Icon, Radio } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <Radio.Group defaultValue="card" accessibilityLabel="Payment method" style={{ width: "100%" }}>
      <Radio.Card value="card" title="Card" description="Pay now" icon={<Icon icon="CreditCard" />} />
      <Radio.Card value="transfer" title="Transfer" description="1 to 2 days" icon={<Icon icon="Document" />} />
    </Radio.Group>
  );
}
