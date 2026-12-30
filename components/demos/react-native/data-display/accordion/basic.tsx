import { View } from "react-native";
import { Accordion } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <Accordion
        defaultValue={["shipping"]}
        items={[
          { key: "shipping", title: "How long does shipping take?", content: "Two to four working days." },
          { key: "returns", title: "Can I return an item?", content: "Yes, within 30 days and free of charge." },
          { key: "gift", title: "Do you wrap gifts?", content: "Choose gift wrap in the cart." },
        ]}
      />
    </View>
  );
}
