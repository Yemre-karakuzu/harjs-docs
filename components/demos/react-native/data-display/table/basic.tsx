import { View } from "react-native";
import { Table } from "@harjs/react-native-ui";

const TEAM = [
  { id: "1", name: "Ada", role: "Developer", city: "London" },
  { id: "2", name: "Alan", role: "Researcher", city: "Manchester" },
  { id: "3", name: "Grace", role: "Developer", city: "New York" },
];

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <Table
        title="Team"
        description="Scroll sideways to see every column."
        trackBy={(person) => person.id}
        data={TEAM}
        columns={[
          { title: "Name", key: "name", config: { width: 96 } },
          { title: "Role", key: "role", config: { width: 128 } },
          { title: "City", key: "city" },
        ]}
        config={{ locale: "en" }}
      />
    </View>
  );
}
