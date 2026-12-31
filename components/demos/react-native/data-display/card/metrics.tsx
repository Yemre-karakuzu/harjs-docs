import { View } from "react-native";
import { Card, Chip, Typography } from "@harjs/react-native-ui";

const METRICS = [
  { label: "Orders", value: "1,284", change: "+12%", color: "green" },
  { label: "Refunds", value: "18", change: "+3%", color: "red" },
] as const;

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 12 }}>
      {METRICS.map(({ label, value, change, color }) => (
        <Card key={label}>
          <Typography.Paragraph size="sm">{label}</Typography.Paragraph>
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
            <Typography.Title size="lg">{value}</Typography.Title>
            <Chip size="sm" variant="surface" color={color} text={change} />
          </View>
        </Card>
      ))}
    </View>
  );
}
