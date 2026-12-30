import { View } from "react-native";
import { GridSystem, Paper } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <GridSystem.Row>
        <GridSystem.Column size={8}>
          <Paper>8 / 12</Paper>
        </GridSystem.Column>
        <GridSystem.Column size={4}>
          <Paper>4 / 12</Paper>
        </GridSystem.Column>
        <GridSystem.Column size={{ xs: 12, md: 6 }}>
          <Paper>Full width on phones</Paper>
        </GridSystem.Column>
        <GridSystem.Column size={{ xs: 12, md: 6 }}>
          <Paper>Half on tablets</Paper>
        </GridSystem.Column>
      </GridSystem.Row>
    </View>
  );
}
