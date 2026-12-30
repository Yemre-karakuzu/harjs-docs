import { View } from "react-native";
import { Steps } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <Steps
        variant="vertical"
        steps={[
          { key: "folder", title: "Project", description: "Name and team", icon: "Folder", content: "Name the project." },
          { key: "files", title: "Files", description: "Optional", icon: "Document", content: "Add the first files." },
          { key: "plan", title: "Plan", description: "Monthly or yearly", icon: "CreditCard", content: "Choose a plan." },
        ]}
        config={{ locale: "en", theme: { completed: "green" } }}
      />
    </View>
  );
}
