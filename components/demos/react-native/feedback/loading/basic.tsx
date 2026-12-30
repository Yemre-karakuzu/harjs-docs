import { Button, useLoading } from "@harjs/react-native-ui";

// Stands in for a request
const save = () => new Promise((resolve) => setTimeout(resolve, 1600));

export default function Demo() {
  const { setIsLoading } = useLoading();

  const handlePress = async () => {
    setIsLoading(true);
    try {
      await save();
    } finally {
      setIsLoading(false);
    }
  };

  return <Button onPress={handlePress}>Save</Button>;
}
