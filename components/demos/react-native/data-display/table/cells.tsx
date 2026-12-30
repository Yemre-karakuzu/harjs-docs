import { View } from "react-native";
import { Avatar, Badge, Table, Typography } from "@harjs/react-native-ui";

const TEAM = [
  { id: "1", name: "Ada", active: true, hours: 38 },
  { id: "2", name: "Alan", active: false, hours: 12 },
  { id: "3", name: "Grace", active: true, hours: 41 },
];

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <Table
        trackBy={(person) => person.id}
        data={TEAM}
        columns={[
          {
            title: "Name",
            config: { width: 128 },
            render: (person) => (
              <>
                <Avatar size="sm" name={person.name} />
                <Typography.Paragraph>{person.name}</Typography.Paragraph>
              </>
            ),
          },
          {
            title: "Status",
            config: { width: 104 },
            render: (person) => (
              <Badge status={person.active ? "success" : "secondary"} text={person.active ? "Active" : "Away"} />
            ),
          },
          { title: "Hours", key: "hours", config: { width: 80, alignContent: "right" } },
        ]}
        config={{ locale: "en" }}
      />
    </View>
  );
}
