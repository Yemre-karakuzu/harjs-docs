import { View } from "react-native";
import { Pagination } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 32 }}>
      <Pagination loading defaultCurrent={2} totalRecords={40} config={{ locale: "en" }} />
      <Pagination totalRecords={0} config={{ locale: "en" }} />
    </View>
  );
}
