import { View } from "react-native";
import { TreeView } from "@harjs/react-native-ui";

type Item = { id: string; name: string; subitems?: Item[] };

const MENU: Item[] = [
  {
    id: "clothes",
    name: "Clothes",
    subitems: [
      { id: "shirts", name: "Shirts" },
      { id: "shoes", name: "Shoes" },
    ],
  },
];

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 20 }}>
      <TreeView
        size="sm"
        variant="filled"
        color="green"
        data={MENU}
        itemKey={(item) => item.id}
        renderItem={(item) => item.name}
        defaultExpanded
        defaultValue="shirts"
        config={{ locale: "en", guide: false }}
      />
      <TreeView
        size="lg"
        data={MENU}
        itemKey={(item) => item.id}
        renderItem={(item) => item.name}
        itemDisabled={(item) => item.id === "shoes"}
        defaultExpanded
        defaultValue="clothes"
        config={{ locale: "en", expandOn: "icon" }}
      />
    </View>
  );
}
