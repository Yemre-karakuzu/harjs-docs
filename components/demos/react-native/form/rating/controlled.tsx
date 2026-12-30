import { useState } from "react";
import { View } from "react-native";
import { Button, Rating } from "@harjs/react-native-ui";

export default function Demo() {
  const [score, setScore] = useState(4);

  return (
    <View style={{ alignItems: "center", gap: 16 }}>
      <Rating
        value={score}
        onChange={setScore}
        color="yellow"
        size="lg"
        description={score ? `You gave ${score} out of 5` : "Not rated yet"}
        config={{ clear: true, locale: "en" }}
      />
      <Button size="sm" variant="outlined" color="gray" disabled={score === 0} onPress={() => setScore(0)}>
        Reset
      </Button>
    </View>
  );
}
