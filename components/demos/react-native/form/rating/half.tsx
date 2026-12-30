import { Rating } from "@harjs/react-native-ui";

export default function Demo() {
  return <Rating size="lg" defaultValue={2.5} color="yellow" config={{ half: true, locale: "en" }} />;
}
