import { Stack } from 'expo-router';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors } from '../../../constants/Colors';

export default function PostsLayout() {
  const router = useRouter();

  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: 'Timeline',
          headerRight: () => (
            <TouchableOpacity onPress={() => router.push('/main/posts/create')} style={{ marginRight: 10 }}>
              <Ionicons name="add-circle-outline" size={28} color={Colors.primary} />
            </TouchableOpacity>
          )
        }}
      />
      <Stack.Screen name="create" options={{ title: 'New Post', presentation: 'modal' }} />
      <Stack.Screen name="[id]" options={{ title: 'Details' }} />
    </Stack>
  );
}
