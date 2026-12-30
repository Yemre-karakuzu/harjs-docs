import { View } from "react-native";
import { GridSystem, Paper } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 24 }}>
      <GridSystem.Grid columns={3} gap={8}>
        <Paper>1</Paper>
        <Paper>2</Paper>
        <Paper>3</Paper>
        <GridSystem.Grid.Item colSpan={2}>
          <Paper>4</Paper>
        </GridSystem.Grid.Item>
        <Paper>5</Paper>
        <GridSystem.Grid.Item colSpan="full">
          <Paper>6</Paper>
        </GridSystem.Grid.Item>
      </GridSystem.Grid>
      <GridSystem.Grid columns="1fr 2fr" gap={8}>
        <Paper>1fr</Paper>
        <Paper>2fr</Paper>
      </GridSystem.Grid>
    </View>
  );
}
