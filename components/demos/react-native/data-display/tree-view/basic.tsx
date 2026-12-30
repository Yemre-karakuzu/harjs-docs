import { Text, View } from "react-native";
import { TreeView } from "@harjs/react-native-ui";

type Item = { id: string; name: string; subitems?: Item[] };

const FILES: Item[] = [
  {
    id: "src",
    name: "src",
    subitems: [
      { id: "app", name: "App.tsx" },
      { id: "lib", name: "lib", subitems: [{ id: "date", name: "date.ts" }] },
    ],
  },
  { id: "readme", name: "README.md" },
];

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <TreeView
        data={FILES}
        itemKey={(item) => item.id}
        renderItem={(item, { group }) => (
          <>
            <Text>{group ? "📁" : "📄"}</Text>
            {item.name}
          </>
        )}
        defaultExpanded={["src"]}
        defaultValue="app"
        config={{ locale: "en" }}
      />
    </View>
  );
}
