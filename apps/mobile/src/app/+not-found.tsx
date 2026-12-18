import { Redirect } from 'expo-router';

// No dead ends: any unknown link (old routes, payment-return) opens the app; index reads the link itself.
export default function NotFound() {
  return <Redirect href="/" />;
}
