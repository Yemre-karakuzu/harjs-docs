import { useState } from "react";
import { View } from "react-native";
import { Slider } from "@harjs/react-native-ui";

export default function Demo() {
  const [price, setPrice] = useState([200, 600]);

  return (
    <View style={{ width: "100%" }}>
      <Slider
        multiple
        label="Price"
        value={price}
        onChange={setPrice}
        config={{
          max: 1000,
          step: 10,
          showValue: true,
          format: (value) => `$${value}`,
          thumb: { minSteps: 5 },
          locale: "en",
        }}
      />
    </View>
  );
}
