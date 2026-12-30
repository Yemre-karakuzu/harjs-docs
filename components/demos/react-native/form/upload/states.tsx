import { View } from "react-native";
import { Upload } from "@harjs/react-native-ui";

const pick = async () => undefined;

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 20 }}>
      <Upload text="Add passport" files={[]} onPick={pick} onChange={() => {}} validation={{ text: "Add a file." }} />
      <Upload text="Disabled" files={[]} onPick={pick} onChange={() => {}} disabled />
    </View>
  );
}
