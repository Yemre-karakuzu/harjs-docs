import { View } from "react-native";
import { Button } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 12 }}>
      <Button fullWidth size="lg">
        Create account
      </Button>
      <Button fullWidth size="lg" variant="outlined" color="gray">
        Sign in
      </Button>
    </View>
  );
}
