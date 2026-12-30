import { View } from "react-native";
import { Button, Paper, Typography } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <Paper title="Members" action={<Button size="sm">Invite</Button>}>
        <Typography.Paragraph>Everyone who can open this project.</Typography.Paragraph>
      </Paper>
    </View>
  );
}
