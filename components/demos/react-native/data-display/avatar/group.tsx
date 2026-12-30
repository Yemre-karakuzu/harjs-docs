import { Avatar } from "@harjs/react-native-ui";

const TEAM = ["Ada Lovelace", "Alan Turing", "Grace Hopper", "Edsger Dijkstra", "Barbara Liskov"];

export default function Demo() {
  return (
    <Avatar.Group max={3} size="lg" config={{ locale: "en" }}>
      {TEAM.map((name) => (
        <Avatar key={name} name={name} />
      ))}
    </Avatar.Group>
  );
}
