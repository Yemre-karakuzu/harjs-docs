import { useState } from "react";
import { View } from "react-native";
import { Pagination } from "@harjs/react-native-ui";

export default function Demo() {
  const [page, setPage] = useState(3);
  const [perPage, setPerPage] = useState(10);

  return (
    <View style={{ width: "100%" }}>
      <Pagination
        currentPage={page}
        perPage={perPage}
        totalRecords={94}
        onChange={(nextPage, nextPerPage) => {
          setPage(nextPage);
          setPerPage(nextPerPage);
        }}
        config={{ locale: "en" }}
      />
    </View>
  );
}
