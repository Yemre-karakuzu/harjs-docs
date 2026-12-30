import { View } from "react-native";
import { Button, Card, Typography } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <Card
        title="Weekly report"
        actions={
          <Button size="sm" variant="borderless">
            Open
          </Button>
        }
      >
        <Typography.Paragraph>Twelve new sign-ups since Monday.</Typography.Paragraph>
      </Card>
    </View>
  );
}
