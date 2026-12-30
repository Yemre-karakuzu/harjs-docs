import { View } from "react-native";
import { Steps } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <Steps
        steps={[
          { key: "cart", title: "Cart", content: "Two items, $84 in total." },
          { key: "address", title: "Address", content: "Where should we send it?" },
          { key: "payment", title: "Payment", content: "Card details." },
        ]}
        config={{ locale: "en" }}
      />
    </View>
  );
}
