import { View } from "react-native";
import { Table } from "@harjs/react-native-ui";

const ORDERS = Array.from({ length: 23 }, (_, index) => ({
  id: `#${1001 + index}`,
  total: `$${(index * 37) % 90 + 10}`,
}));

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <Table
        trackBy={(order) => order.id}
        data={ORDERS}
        columns={[
          { title: "Order", key: "id" },
          { title: "Total", key: "total", config: { width: 96, alignContent: "right" } },
        ]}
        pagination={{ totalRecords: ORDERS.length, perPage: 5 }}
        config={{ locale: "en" }}
      />
    </View>
  );
}
