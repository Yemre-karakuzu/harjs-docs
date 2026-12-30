import { Text, View } from "react-native";
import { Steps } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <Steps
        steps={[
          { key: "account", title: "Account", icon: "User", content: "Your name and photo." },
          { key: "security", title: "Security", icon: "EyeSlash", content: "Choose a password." },
          { key: "alerts", title: "Alerts", icon: <Text>🔔</Text>, content: "What should we tell you about?" },
        ]}
        config={{ locale: "en", header: true }}
      />
    </View>
  );
}
