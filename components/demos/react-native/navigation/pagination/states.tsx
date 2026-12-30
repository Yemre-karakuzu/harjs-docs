import { View } from "react-native";
import { Pagination } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 32 }}>
      <Pagination loading currentPage={2} totalRecords={40} onChange={() => {}} config={{ locale: "en" }} />
      <Pagination currentPage={1} totalRecords={0} onChange={() => {}} config={{ locale: "en" }} />
    </View>
  );
}
