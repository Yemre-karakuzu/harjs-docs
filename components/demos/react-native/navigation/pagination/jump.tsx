import { useState } from "react";
import { View } from "react-native";
import { Pagination } from "@harjs/react-native-ui";

export default function Demo() {
  const [page, setPage] = useState(1);

  return (
    <View style={{ width: "100%" }}>
      <Pagination
        showQuickJumper
        showTotal={false}
        currentPage={page}
        totalRecords={940}
        onChange={setPage}
        config={{ locale: "en" }}
      />
    </View>
  );
}
