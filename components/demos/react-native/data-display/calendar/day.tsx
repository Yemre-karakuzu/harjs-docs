import { View } from "react-native";
import { Calendar } from "@harjs/react-native-ui";

const at = (hour: number, minute = 0) => {
  const date = new Date();
  date.setHours(hour, minute, 0, 0);
  return date;
};

const EVENTS = [
  { id: 1, title: "Design review", start: at(10), end: at(12) },
  { id: 2, title: "Interview", start: at(11), end: at(12, 30) },
  { id: 3, title: "Lunch", start: at(13), end: at(14) },
];

export default function Demo() {
  return (
    <View style={{ width: "100%" }}>
      <Calendar
        trackedBy="id"
        data={EVENTS}
        renderItem={(event) => event.title}
        defaultView="Day"
        height={400}
        config={{ locale: "en" }}
      />
    </View>
  );
}
