import { View } from "react-native";
import { TreeView } from "@harjs/react-native-ui";

type Item = { id: string; name: string; subitems?: Item[] };

const PLACES: Item[] = [
  {
    id: "europe",
    name: "Europe",
    subitems: [
      { id: "berlin", name: "Berlin" },
      { id: "paris", name: "Paris" },
    ],
  },
  {
    id: "asia",
    name: "Asia",
    subitems: [
      { id: "ankara", name: "Ankara" },
      { id: "tokyo", name: "Tokyo" },
    ],
  },
];

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <TreeView
        data={PLACES}
        itemKey={(item) => item.id}
        renderItem={(item) => item.name}
        config={{ locale: "en", title: "Cities", search: true, expandAll: true }}
      />
    </View>
  );
}
