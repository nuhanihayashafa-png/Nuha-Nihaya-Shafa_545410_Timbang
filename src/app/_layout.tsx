import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="formeditlocation" options={{ title: 'Edit Data Pasar' }} />
    </Stack>
  );
}
