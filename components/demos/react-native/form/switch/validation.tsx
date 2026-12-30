import { useState } from "react";
import { Switch } from "@harjs/react-native-ui";

export default function Demo() {
  const [accepted, setAccepted] = useState(false);

  return (
    <Switch
      label="Accept terms"
      checked={accepted}
      onChange={setAccepted}
      validation={{ text: accepted ? undefined : "Accept the terms to continue." }}
    />
  );
}
