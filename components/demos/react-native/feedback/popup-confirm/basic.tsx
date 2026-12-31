import { Button, useConfirm, useNotification } from "@harjs/react-native-ui";

export default function Demo() {
  const confirm = useConfirm();
  const notification = useNotification();

  const remove = async () => {
    const confirmed = await confirm.ask({
      title: "Delete the project?",
      message: "This cannot be undone.",
      status: "delete",
      confirmText: "Delete",
      cancelText: "Keep it",
    });
    if (confirmed) notification.success("Project deleted");
  };

  return (
    <Button color="red" onPress={remove}>
      Delete project
    </Button>
  );
}
