import { useState } from "react";
import { View } from "react-native";
import { Avatar, Button, Skeleton, Typography } from "@harjs/react-native-ui";

export default function Demo() {
  const [loading, setLoading] = useState(true);

  return (
    <View style={{ width: "100%", gap: 24 }}>
      <View aria-busy={loading} style={{ flexDirection: "row", alignItems: "center", gap: 12, height: 48 }}>
        {loading ? (
          <>
            <Skeleton shape="circle" width={40} />
            <View style={{ flex: 1, gap: 8 }}>
              <Skeleton width="50%" />
              <Skeleton width="80%" />
            </View>
          </>
        ) : (
          <>
            <Avatar size="lg" name="Ada Lovelace" />
            <Typography.Paragraph>Ada Lovelace</Typography.Paragraph>
          </>
        )}
      </View>
      <Button size="sm" variant="outlined" color="gray" onPress={() => setLoading((current) => !current)}>
        {loading ? "Show content" : "Show skeleton"}
      </Button>
    </View>
  );
}
