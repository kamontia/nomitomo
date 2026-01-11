import { Stack } from 'expo-router';

export default function ProfileLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'My Profile' }} />
      <Stack.Screen name="edit" options={{ title: 'Edit Profile', presentation: 'modal' }} />
      <Stack.Screen name="phone-auth" options={{ title: 'Verify Phone', presentation: 'modal' }} />
    </Stack>
  );
}
