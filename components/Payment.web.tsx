import { Text, View } from "react-native";

import type { PaymentProps } from "@/types/type";

const Payment = (_props: PaymentProps) => (
  <View className="my-10 rounded-xl bg-general-600 p-4">
    <Text className="text-center font-JakartaMedium">
      Card payments are available in the RideNest mobile app.
    </Text>
  </View>
);

export default Payment;
