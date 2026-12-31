import { Rating } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <Rating readOnly value={4.3} color="yellow" description="4.3 from 128 reviews" config={{ locale: "en" }} />
  );
}
