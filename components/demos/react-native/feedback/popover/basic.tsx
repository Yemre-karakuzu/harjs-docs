import { Button, Popover } from "@harjs/react-native-ui";

export default function Demo() {
  return (
    <Popover title="Shipping" message="Two to four working days.">
      <Button variant="outlined" color="gray">
        Details
      </Button>
    </Popover>
  );
}
