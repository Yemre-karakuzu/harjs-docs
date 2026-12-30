import { Button, EmptyState } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <EmptyState
      title="No messages yet"
      description="New messages will appear here."
      action={<Button size="sm">Write a message</Button>}
    />
  );
}
