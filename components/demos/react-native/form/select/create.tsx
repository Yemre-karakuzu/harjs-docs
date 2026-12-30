import { useState } from "react";
import { View } from "react-native";
import { Select } from "@harjs/react-native-ui";

type Label = { value: string | number | null; text: string };

export default function Demo() {
  const [labels, setLabels] = useState<Label[]>([
    { value: "bug", text: "Bug" },
    { value: "idea", text: "Idea" },
  ]);
  const [selected, setSelected] = useState<Label[]>([]);

  const create = ({ text }: Label) => {
    const label = { value: text.toLowerCase(), text };
    setLabels((current) => [...current, label]);
    setSelected((current) => [...current, label]);
  };

  return (
    <View style={{ width: "100%" }}>
      <Select
        multiple
        label="Labels"
        placeholder="Search or create"
        options={labels}
        value={selected}
        onChange={setSelected}
        onCreate={create}
        config={{ locale: "en" }}
      />
    </View>
  );
}
