import { useState } from "react";
import { View } from "react-native";
import { Input, Steps } from "@harjs/react-native-ui";

type Form = { email: string };
type FieldProps = { value: string; onChange: (value: string) => void; errors?: Partial<Form> };

const EmailField = ({ value, onChange, errors }: FieldProps) => (
  <Input type="email" label="Email" value={value} onChangeText={onChange} validation={{ text: errors?.email }} />
);

export default function Demo() {
  const [email, setEmail] = useState("");

  return (
    <View style={{ width: "100%" }}>
      <Steps<Form>
        steps={[
          { key: "email", title: "Email", content: <EmailField value={email} onChange={setEmail} /> },
          { key: "done", title: "Done", content: `We will write to ${email}.` },
        ]}
        validation={{
          data: { email },
          rules: [{ step: 1, key: "email", shape: [{ type: "email", message: "Enter a valid email address." }] }],
        }}
        config={{ locale: "en" }}
      />
    </View>
  );
}
