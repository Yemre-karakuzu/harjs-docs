import { View } from "react-native";
import { Icon, SearchField } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 12 }}>
      <SearchField placeholder="Search people" icon={<Icon icon="User" />} config={{ locale: "en" }} />
      <SearchField placeholder="Search" disabled config={{ locale: "en" }} />
    </View>
  );
}
