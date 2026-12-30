import { useState } from "react";
import { View } from "react-native";
import { Button, Progress } from "@harjs/react-native-ui";

export default function Demo() {
  const [value, setValue] = useState(40);

  return (
    <View style={{ width: "100%", alignItems: "center", gap: 20 }}>
      <Progress value={value} accessibilityLabel="Download" />
      <Button size="sm" variant="outlined" color="gray" onPress={() => setValue((current) => (current + 20) % 120)}>
        Add 20%
      </Button>
    </View>
  );
}
