import { useState } from "react";
import { View } from "react-native";
import { Slider, Typography } from "@harjs/react-native-ui";

export default function Demo() {
  const [value, setValue] = useState(60);
  const [saved, setSaved] = useState(60);

  return (
    <View style={{ width: "100%", gap: 12 }}>
      <Slider label="Temperature" value={value} onChange={setValue} onChangeEnd={setSaved} />
      <Typography.Paragraph>{`Now ${value}, saved ${saved}`}</Typography.Paragraph>
    </View>
  );
}
