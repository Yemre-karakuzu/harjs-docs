import { View } from "react-native";
import { GridSystem, Paper } from "@harjs/react-native-ui";

const { Row, Column } = GridSystem;

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <Row>
        <Column size={8}>
          <Paper>8 / 12</Paper>
        </Column>
        <Column size={4}>
          <Paper>4 / 12</Paper>
        </Column>
        <Column size={{ xs: 12, md: 6 }}>
          <Paper>Full width on phones</Paper>
        </Column>
        <Column size={{ xs: 12, md: 6 }}>
          <Paper>Half on tablets</Paper>
        </Column>
      </Row>
    </View>
  );
}
