import { useState } from "react";
import { Button, Wizard } from "@harjs/react-native-ui";

type Trip = { city: string };

export default function Demo() {
  const [open, setOpen] = useState(false);
  const [trip, setTrip] = useState<Partial<Trip>>({});

  return (
    <>
      <Button onPress={() => setOpen(true)}>Plan a trip</Button>
      <Wizard.Drawer<Trip>
        open={{ get: open, set: setOpen }}
        title="Plan a trip"
        data={{ get: trip, set: setTrip }}
        steps={[
          { key: "city", title: "City", content: "Where do you want to go?" },
          { key: "dates", title: "Dates", content: "When do you travel?" },
          { key: "summary", title: "Summary", content: "Everything is ready." },
        ]}
        onCompleted={() => setOpen(false)}
        config={{ locale: "en" }}
      />
    </>
  );
}
