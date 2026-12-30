import { View } from "react-native";
import { SearchField } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 12 }}>
      <SearchField size="sm" placeholder="Small" config={{ locale: "en" }} />
      <SearchField size="md" placeholder="Medium" config={{ locale: "en" }} />
      <SearchField size="lg" placeholder="Large" config={{ locale: "en" }} />
    </View>
  );
}
