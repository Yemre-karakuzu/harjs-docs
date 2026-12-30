import { useState } from "react";
import { View } from "react-native";
import { Chip } from "@harjs/react-native-ui";

export default function Demo() {
  const [filters, setFilters] = useState(["Berlin", "Under $50", "In stock"]);

  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
      {filters.map((filter) => (
        <Chip
          key={filter}
          text={filter}
          color="gray"
          onDelete={() => setFilters((current) => current.filter((item) => item !== filter))}
          config={{ locale: "en" }}
        />
      ))}
    </View>
  );
}
