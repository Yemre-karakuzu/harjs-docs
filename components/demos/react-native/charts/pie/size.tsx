import { Pie } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <Pie
      size={128}
      title="Storage"
      data={[
        { text: "Photos", value: 48 },
        { text: "Apps", value: 31 },
        { text: "Music", value: 12 },
        { text: "Other", value: 9 },
      ]}
    />
  );
}
