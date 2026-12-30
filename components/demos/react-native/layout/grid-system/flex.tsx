import { Chip, GridSystem } from "@harjs/react-native-ui";

const TOPICS = ["Design", "Mobile", "Research", "Web", "Testing", "Docs"];

export default function Demo() {
  return (
    <GridSystem.Flex flexWrap="wrap" justifyContent="center" gap={8}>
      {TOPICS.map((topic) => (
        <Chip key={topic} text={topic} />
      ))}
    </GridSystem.Flex>
  );
}
