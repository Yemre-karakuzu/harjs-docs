import { useState, type Dispatch, type SetStateAction } from "react";
import { View } from "react-native";
import { Input, useNotification, Wizard } from "@harjs/react-native-ui";

type Account = { name: string; email: string };
type StepProps = {
  data?: { get: Partial<Account>; set: Dispatch<SetStateAction<Partial<Account>>> };
  errors?: Partial<Account>;
};

const NameStep = ({ data, errors }: StepProps) => (
  <Input
    label="Name"
    value={data?.get.name ?? ""}
    onChangeText={(name) => data?.set((current) => ({ ...current, name }))}
    validation={{ text: errors?.name }}
  />
);

const EmailStep = ({ data, errors }: StepProps) => (
  <Input
    type="email"
    label="Email"
    value={data?.get.email ?? ""}
    onChangeText={(email) => data?.set((current) => ({ ...current, email }))}
    validation={{ text: errors?.email }}
  />
);

export default function Demo() {
  const [account, setAccount] = useState<Partial<Account>>({});
  const notification = useNotification();

  return (
    <View style={{ width: "100%" }}>
      <Wizard<Account>
        title="New account"
        description="Two short steps."
        data={{ get: account, set: setAccount }}
        steps={[
          { key: "name", title: "Profile", content: <NameStep /> },
          { key: "email", title: "Contact", content: <EmailStep /> },
        ]}
        validation={{
          data: { name: account.name ?? "", email: account.email ?? "" },
          rules: [
            { step: 1, key: "name", shape: [{ type: "required", message: "Enter a name." }] },
            { step: 2, key: "email", shape: [{ type: "email", message: "Enter a valid email address." }] },
          ],
        }}
        onCompleted={() => notification.success("Account created")}
        config={{ locale: "en" }}
      />
    </View>
  );
}
