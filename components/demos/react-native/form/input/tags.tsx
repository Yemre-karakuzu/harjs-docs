import { useState } from "react";
import { View } from "react-native";
import { Input } from "@harjs/react-native-ui";

export default function Demo() {
  const [tags, setTags] = useState(["mobile", "design"]);
  const [error, setError] = useState<string>();

  return (
    <View style={{ width: "100%" }}>
      <Input.Tags
        label="Tags"
        placeholder="Add a tag"
        value={tags}
        onChange={(next) => {
          setTags(next);
          setError(undefined);
        }}
        max={4}
        onReject={({ value, reason }) =>
          setError(reason === "max" ? "Four tags at most." : `"${value}" is already in the list.`)
        }
        validation={error ? { text: error } : undefined}
        config={{ editable: true, locale: "en" }}
      />
    </View>
  );
}
