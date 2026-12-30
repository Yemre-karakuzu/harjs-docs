import { View } from "react-native";
import { Icon, Rating } from "@harjs/react-native-ui";

const FACES = ["😞", "🙁", "😐", "🙂", "😍"];
const NAMES = ["Very bad", "Bad", "Okay", "Good", "Excellent"];

export default function Demo() {
  return (
    <View style={{ alignItems: "center", gap: 20 }}>
      <Rating size="lg" color="red" defaultValue={3} config={{ icon: <Icon icon="Heart-Fill" />, locale: "en" }} />
      <Rating
        size="lg"
        defaultValue={4}
        config={{
          highlight: "single",
          icon: (item) => FACES[item - 1],
          texts: { value: (value) => NAMES[value - 1] ?? "Not rated" },
        }}
      />
    </View>
  );
}
