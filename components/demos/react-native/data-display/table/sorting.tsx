import { View } from "react-native";
import { Table } from "@harjs/react-native-ui";

const CITIES = [
  { name: "Ankara", people: 5.8 },
  { name: "Berlin", people: 3.7 },
  { name: "Istanbul", people: 15.7 },
  { name: "London", people: 8.9 },
];

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <Table
        trackBy={(city) => city.name}
        data={CITIES}
        columns={[
          { title: "City", key: "name", config: { width: 136 } },
          { title: "Millions", key: "people", config: { width: 128, alignContent: "right" } },
        ]}
        config={{ locale: "en", isProperties: true, isStriped: true, globalSearch: { placeholder: "Search cities" } }}
      />
    </View>
  );
}
