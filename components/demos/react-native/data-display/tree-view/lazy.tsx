import { View } from "react-native";
import { TreeView } from "@harjs/react-native-ui";

type Item = { id: string; name: string; folder?: boolean };

const DRIVE: Item[] = [
  { id: "photos", name: "Photos", folder: true },
  { id: "music", name: "Music", folder: true },
];

// Stands in for a request
const load = (item: Item) =>
  new Promise<Item[]>((resolve) =>
    setTimeout(() => resolve([1, 2].map((n) => ({ id: `${item.id}-${n}`, name: `${item.name} ${n}` }))), 1000),
  );

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <TreeView
        data={DRIVE}
        itemKey={(item) => item.id}
        renderItem={(item) => item.name}
        itemLazy={(item) => Boolean(item.folder)}
        loadItems={load}
        config={{ locale: "en" }}
      />
    </View>
  );
}
