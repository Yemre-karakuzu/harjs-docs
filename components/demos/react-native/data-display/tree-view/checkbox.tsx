import { useState } from "react";
import { View } from "react-native";
import { TreeView, Typography } from "@harjs/react-native-ui";

type Item = { id: string; name: string; subitems?: Item[] };

const TEAMS: Item[] = [
  {
    id: "design",
    name: "Design",
    subitems: [
      { id: "ada", name: "Ada" },
      { id: "grace", name: "Grace" },
    ],
  },
  { id: "mobile", name: "Mobile", subitems: [{ id: "alan", name: "Alan" }] },
];

export default function Demo() {
  const [people, setPeople] = useState<(string | number)[]>(["ada"]);

  return (
    <View style={{ width: "100%", gap: 12 }}>
      <TreeView
        multiple
        data={TEAMS}
        itemKey={(item) => item.id}
        renderItem={(item) => item.name}
        defaultExpanded
        value={people}
        onChange={setPeople}
        config={{ locale: "en", checkbox: true }}
      />
      <Typography.Paragraph size="sm">{`Selected: ${people.join(", ") || "nobody"}`}</Typography.Paragraph>
    </View>
  );
}
