import { useState } from "react";
import { Button, Drawer, Input } from "@harjs/react-native-ui";

type Profile = { name: string };
type FieldProps = { value: string; onChange: (value: string) => void; errors?: Partial<Profile> };

const NameField = ({ value, onChange, errors }: FieldProps) => (
  <Input label="Name" value={value} onChangeText={onChange} validation={{ text: errors?.name }} />
);

export default function Demo() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");

  return (
    <>
      <Button onPress={() => setOpen(true)}>Edit profile</Button>
      <Drawer<Profile>
        open={{ get: open, set: setOpen }}
        placement="bottom"
        title="Profile"
        validation={{
          data: { name },
          rules: [{ key: "name", shape: [{ type: "required", message: "Enter a name before closing." }] }],
        }}
        config={{ locale: "en" }}
      >
        <NameField value={name} onChange={setName} />
      </Drawer>
    </>
  );
}
