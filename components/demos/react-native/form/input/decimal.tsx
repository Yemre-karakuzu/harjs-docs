import { useState } from "react";
import { View } from "react-native";
import { Input, Typography } from "@harjs/react-native-ui";

export default function Demo() {
  const [weight, setWeight] = useState("12.5");
  const [amount, setAmount] = useState("1234567.5");

  return (
    <View style={{ width: "100%", gap: 16 }}>
      <Input.Decimal label="Weight" locale="en-US" value={weight} onChangeText={setWeight}>
        <Input.AddonAfter>kg</Input.AddonAfter>
      </Input.Decimal>
      <Input.FormattedDecimal
        label="Amount"
        locale="en-US"
        digits={{ minimum: 2, maximum: 2 }}
        value={amount}
        onChangeText={setAmount}
      >
        <Input.AddonBefore>$</Input.AddonBefore>
      </Input.FormattedDecimal>
      <Typography.Paragraph size="sm">{`${weight} and ${amount}`}</Typography.Paragraph>
    </View>
  );
}
