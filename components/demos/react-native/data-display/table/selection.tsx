import { useState } from "react";
import { View } from "react-native";
import { Button, Table } from "@harjs/react-native-ui";

const FILES = [
  { id: "1", name: "report.pdf", size: "1.2 MB" },
  { id: "2", name: "budget.xlsx", size: "86 KB" },
  { id: "3", name: "locked.zip", size: "9 MB" },
];

export default function Demo() {
  const [selected, setSelected] = useState<typeof FILES>([]);

  return (
    <View style={{ width: "100%" }}>
      <Table
        title="Files"
        extra={
          <Button size="sm" variant="outlined" color="red" disabled={selected.length === 0}>
            {`Delete ${selected.length}`}
          </Button>
        }
        trackBy={(file) => file.id}
        data={FILES}
        columns={[
          { title: "Name", key: "name", config: { width: 128 } },
          { title: "Size", key: "size", config: { width: 88 } },
        ]}
        selections={setSelected}
        selectionDisabled={(file) => file.id === "3"}
        config={{ locale: "en" }}
      />
    </View>
  );
}
