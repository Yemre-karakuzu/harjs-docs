import { Chip, GridSystem } from "@harjs/react-native-ui";

const { Flex } = GridSystem;
const TOPICS = ["Design", "Mobile", "Research", "Web", "Testing", "Docs"];

export default function Demo() {
  return (
    <Flex flexWrap="wrap" justifyContent="center" gap={8}>
      {TOPICS.map((topic) => (
        <Chip key={topic} text={topic} />
      ))}
    </Flex>
  );
}
