import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, TextInput } from 'react-native';
import { db } from '../../../services/firebase';
import { collection, query, orderBy, getDocs } from 'firebase/firestore';
import { useRouter } from 'expo-router';
import { Colors } from '../../../constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import PostListItem from './PostListItem';

export default function PostListScreen() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterText, setFilterText] = useState('');
  const router = useRouter();

  const fetchPosts = async () => {
    setLoading(true);
    try {
      // In a real app with many posts, use pagination and composite indexes
      const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const postsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setPosts(postsData);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Performance Optimization:
  // - Memoize filteredPosts to prevent expensive re-calculation on every render
  // - Expected impact: Reduced CPU usage during typing in search
  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      if (!filterText) return true;
      const text = filterText.toLowerCase();
      return (
        post.title?.toLowerCase().includes(text) ||
        post.locationName?.toLowerCase().includes(text) ||
        post.tags?.some((tag: string) => tag.toLowerCase().includes(text))
      );
    });
  }, [posts, filterText]);

  // Performance Optimization: Use useCallback to maintain stable reference
  const handlePress = useCallback((id: string) => {
    router.push(`/main/posts/${id}`);
  }, [router]);

  // Performance Optimization:
  // - Use useCallback for renderItem to prevent FlatList from re-rendering all items unnecessarily
  // - PostListItem is wrapped in React.memo
  // - Expected impact: Drastically reduced re-renders during parent state updates (typing)
  const renderItem = useCallback(({ item }: { item: any }) => (
    <PostListItem item={item} onPress={handlePress} />
  ), [handlePress]);

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={Colors.lightText} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search area, tag..."
          value={filterText}
          onChangeText={setFilterText}
        />
      </View>

      <FlatList
        data={filteredPosts}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        refreshing={loading}
        onRefresh={fetchPosts}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.center}>
            <Text style={styles.emptyText}>No posts found.</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    margin: 10,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  searchIcon: {
    marginRight: 5,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
  },
  list: {
    padding: 10,
  },
  center: {
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    color: Colors.lightText,
  },
});
