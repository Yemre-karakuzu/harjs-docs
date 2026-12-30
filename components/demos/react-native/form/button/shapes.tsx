import { View } from "react-native";
import { Button, Icon } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ flexDirection: "row", gap: 12 }}>
      <Button shape="square" accessibilityLabel="Add" icon={{ element: <Icon icon="Add" /> }} />
      <Button shape="circle" accessibilityLabel="Search" icon={{ element: <Icon icon="MagnifyingGlass" /> }} />
      <Button
        shape="circle"
        variant="outlined"
        color="gray"
        accessibilityLabel="Close"
        icon={{ element: <Icon icon="X" /> }}
      />
    </View>
  );
}
