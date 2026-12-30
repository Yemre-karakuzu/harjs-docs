import { View } from "react-native";
import { Avatar, Select, Typography } from "@harjs/react-native-ui";

const PEOPLE = [
  { value: 1, text: "Ada Lovelace" },
  { value: 2, text: "Alan Turing" },
  { value: 3, text: "Grace Hopper" },
];

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <Select
        label="Assignee"
        placeholder="Choose a person"
        options={PEOPLE}
        renderOption={(option) => (
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Avatar size="sm" name={option.text} />
            <Typography.Paragraph>{option.text}</Typography.Paragraph>
          </View>
        )}
        config={{ locale: "en" }}
      />
    </View>
  );
}
