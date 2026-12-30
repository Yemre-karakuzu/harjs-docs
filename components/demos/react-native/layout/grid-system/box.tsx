import { View } from "react-native";
import { Button, GridSystem } from "@harjs/react-native-ui";

const { Box } = GridSystem;

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <Box direction="flex-end">
        <Button variant="outlined" color="gray">
          Cancel
        </Button>
        <Button>Save</Button>
      </Box>
    </View>
  );
}
