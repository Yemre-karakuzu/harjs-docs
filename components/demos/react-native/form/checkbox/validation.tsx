import { useState } from "react";
import { Checkbox } from "@harjs/react-native-ui";

export default function Demo() {
  const [accepted, setAccepted] = useState(false);

  return (
    <Checkbox
      label="Accept terms"
      checked={accepted}
      onChange={setAccepted}
      validation={{ text: accepted ? undefined : "Accept the terms to continue." }}
    />
  );
}
