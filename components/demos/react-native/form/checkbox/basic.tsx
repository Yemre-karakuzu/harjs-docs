import { useState } from "react";
import { Checkbox } from "@harjs/react-native-ui";

export default function Demo() {
  const [accepted, setAccepted] = useState(true);

  return <Checkbox label="Accept terms" checked={accepted} onChange={setAccepted} />;
}
