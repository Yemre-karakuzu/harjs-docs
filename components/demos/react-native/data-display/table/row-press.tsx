import { View } from "react-native";
import { Table, useNotification } from "@harjs/react-native-ui";

const INVOICES = [
  { id: "INV-7", customer: "Aurora", late: false },
  { id: "INV-8", customer: "Northwind", late: true },
  { id: "INV-9", customer: "Studio K", late: false },
];

export default function Demo() {
  const notification = useNotification();

  return (
    <View style={{ width: "100%" }}>
      <Table
        trackBy={(invoice) => invoice.id}
        data={INVOICES}
        columns={[
          { title: "Invoice", key: "id", config: { width: 112 } },
          { title: "Customer", key: "customer" },
        ]}
        rowBackgroundColor={(invoice) => (invoice.late ? "rgba(239, 68, 68, 0.12)" : undefined)}
        onRowPress={(invoice) => notification.information(invoice.id, { message: invoice.customer })}
        config={{ locale: "en" }}
      />
    </View>
  );
}
