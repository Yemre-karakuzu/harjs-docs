import { View } from "react-native";
import { GridSystem, Paper } from "@harjs/react-native-ui";

const { Grid } = GridSystem;

export default function Demo() {
  return (
    <View style={{ width: "100%", gap: 24 }}>
      <Grid columns={3} gap={8}>
        <Paper>1</Paper>
        <Paper>2</Paper>
        <Paper>3</Paper>
        <Grid.Item colSpan={2}>
          <Paper>4</Paper>
        </Grid.Item>
        <Paper>5</Paper>
        <Grid.Item colSpan="full">
          <Paper>6</Paper>
        </Grid.Item>
      </Grid>
      <Grid columns="1fr 2fr" gap={8}>
        <Paper>1fr</Paper>
        <Paper>2fr</Paper>
      </Grid>
    </View>
  );
}
