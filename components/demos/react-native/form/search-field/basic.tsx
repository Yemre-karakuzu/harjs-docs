import { useState } from "react";
import { View } from "react-native";
import { SearchField, Typography } from "@harjs/react-native-ui";

const CITIES = ["Ankara", "Berlin", "Istanbul", "London", "Paris", "Rome"];

export default function Demo() {
  const [query, setQuery] = useState("");
  const results = CITIES.filter((city) => city.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <View style={{ width: "100%", gap: 12 }}>
      <SearchField placeholder="Search cities" value={query} onChange={setQuery} config={{ locale: "en" }} />
      <Typography.Paragraph>{results.join(", ") || "No city found"}</Typography.Paragraph>
    </View>
  );
}
