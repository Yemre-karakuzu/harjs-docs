import { useState } from "react";
import { View } from "react-native";
import { Checkbox } from "@harjs/react-native-ui";

const ITEMS = ["Email", "SMS", "Push"];

export default function Demo() {
  const [selected, setSelected] = useState(["Email"]);
  const all = selected.length === ITEMS.length;

  return (
    <View style={{ gap: 16 }}>
      <Checkbox
        label="All notifications"
        checked={all}
        indeterminate={selected.length > 0}
        onChange={() => setSelected(all ? [] : ITEMS)}
      />
      <View style={{ gap: 16, paddingLeft: 24 }}>
        {ITEMS.map((item) => (
          <Checkbox
            key={item}
            label={item}
            checked={selected.includes(item)}
            onChange={(checked) =>
              setSelected((current) => (checked ? [...current, item] : current.filter((entry) => entry !== item)))
            }
          />
        ))}
      </View>
    </View>
  );
}
