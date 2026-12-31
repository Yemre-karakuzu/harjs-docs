import { View } from "react-native";
import { Calendar, useNotification } from "@harjs/react-native-ui";

const at = (day: number, hour: number, minute = 0) => {
  const date = new Date();
  date.setDate(date.getDate() + day);
  date.setHours(hour, minute, 0, 0);
  return date;
};

const EVENTS = [
  { id: 1, title: "Stand-up", start: at(0, 9), end: at(0, 9, 30) },
  { id: 2, title: "Design review", start: at(0, 11), end: at(0, 12) },
  { id: 3, title: "Release", start: at(1, 14), end: at(1, 16) },
];

export default function Demo() {
  const notification = useNotification();

  return (
    <View style={{ width: "100%" }}>
      <Calendar
        trackedBy="id"
        data={EVENTS}
        renderItem={(event) => event.title}
        defaultView="Month"
        onEventPress={(event) => notification.information(event.title)}
        config={{ locale: "en" }}
      />
    </View>
  );
}
