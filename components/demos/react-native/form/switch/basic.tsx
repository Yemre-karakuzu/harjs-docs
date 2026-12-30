import { useState } from "react";
import { Switch } from "@harjs/react-native-ui";

export default function Demo() {
  const [enabled, setEnabled] = useState(true);

  return <Switch label="Notifications" checked={enabled} onChange={setEnabled} />;
}
