import { View } from "react-native";
import { Button, GridSystem } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <GridSystem.Box direction="flex-end">
        <Button variant="outlined" color="gray">
          Cancel
        </Button>
        <Button>Save</Button>
      </GridSystem.Box>
    </View>
  );
}
