import { useState } from "react";
import { View } from "react-native";
import { Select } from "@harjs/react-native-ui";

const CITIES = [
  { value: 1, text: "Ankara" },
  { value: 2, text: "Berlin" },
  { value: 3, text: "Istanbul" },
  { value: 4, text: "London" },
  { value: 5, text: "Paris" },
];
type City = { value: string | number | null; text: string };

export default function Demo() {
  const [city, setCity] = useState<City | undefined>(CITIES[2]);

  return (
    <View style={{ width: "100%" }}>
      <Select label="City" options={CITIES} value={city} onChange={setCity} config={{ clear: true, locale: "en" }} />
    </View>
  );
}
