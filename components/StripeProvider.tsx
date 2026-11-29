import type { PropsWithChildren } from "react";

import { StripeProvider as NativeStripeProvider } from "@stripe/stripe-react-native";

const StripeProvider = ({ children }: PropsWithChildren) => (
  <NativeStripeProvider
    publishableKey={process.env.EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY!}
    merchantIdentifier="merchant.com.ridenest"
    urlScheme="ridenest"
  >
    {children}
  </NativeStripeProvider>
);

export default StripeProvider;
