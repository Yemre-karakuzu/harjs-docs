import { View } from "react-native";
import { Pagination } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <Pagination
        showQuickJumper
        showTotal={false}
        defaultCurrent={12}
        totalRecords={940}
        config={{ locale: "en" }}
      />
    </View>
  );
}
