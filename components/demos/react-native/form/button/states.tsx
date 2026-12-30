import { useState } from "react";
import { View } from "react-native";
import { Button } from "@harjs/react-native-ui";

export default function Demo() {
  const [loading, setLoading] = useState(false);

  const save = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <View style={{ alignItems: "center", gap: 12 }}>
      <Button loading={loading} onPress={save}>
        {loading ? "Saving" : "Save changes"}
      </Button>
      <Button loading variant="outlined" color="gray">
        Loading
      </Button>
      <Button disabled>Disabled</Button>
    </View>
  );
}
