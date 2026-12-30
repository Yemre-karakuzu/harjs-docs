import { useState } from "react";
import { View } from "react-native";
import { Select } from "@harjs/react-native-ui";

const ROLES = [
  { value: "design", text: "Design" },
  { value: "mobile", text: "Mobile" },
  { value: "web", text: "Web" },
  { value: "research", text: "Research" },
];
type Role = { value: string | number | null; text: string };

export default function Demo() {
  const [roles, setRoles] = useState<Role[]>(ROLES.slice(0, 2));

  return (
    <View style={{ width: "100%", gap: 16 }}>
      <Select multiple label="Roles" options={ROLES} value={roles} onChange={setRoles} config={{ locale: "en" }} />
      <Select
        multiple
        selectionCount
        label="Same roles, counted"
        options={ROLES}
        value={roles}
        onChange={setRoles}
        config={{ locale: "en" }}
      />
    </View>
  );
}
