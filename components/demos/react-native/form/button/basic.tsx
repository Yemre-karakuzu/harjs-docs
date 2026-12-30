import { useState } from "react";
import { Button } from "@harjs/react-native-ui";

export default function Demo() {
  const [count, setCount] = useState(0);

  return <Button onPress={() => setCount(count + 1)}>{count === 0 ? "Tap me" : `Tapped ${count} times`}</Button>;
}
