import { View } from "react-native";
import { Alert, Button, Icon, Typography } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 12 }}>
      <Alert
        status="danger"
        heading="The form has errors"
        message={["Enter your name.", ["At least two letters."], "Choose a date."]}
      />
      <Alert status="success" message="Order 1042 is ready to ship." emphasize={["1042"]} />
      <Alert icon={{ element: <Icon icon="Bell" /> }}>
        <Typography.Paragraph>Turn on notifications?</Typography.Paragraph>
        <Button size="sm">Turn on</Button>
      </Alert>
    </View>
  );
}
