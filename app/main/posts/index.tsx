import React, { useEffect, useState, useMemo, useCallback, memo } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { db } from '../../../services/firebase';
import { collection, query, orderBy, getDocs } from 'firebase/firestore';
import { useRouter } from 'expo-router';
import { Colors } from '../../../constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';

// Optimization: Extract item component and memoize it to prevent unnecessary re-renders
const PostItem = memo(({ item, onPress }: { item: any, onPress: (id: string) => void }) => (
  <TouchableOpacity
    style={styles.card}
    onPress={() => onPress(item.id)}
  >
    <View style={styles.cardHeader}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.date}>
        {item.datetime?.seconds ? format(new Date(item.datetime.seconds * 1000), 'MM/dd HH:mm') : '-'}
      </Text>
    </View>
    <Text style={styles.location}>📍 {item.locationName}</Text>
    <Text style={styles.budget}>💰 {item.budget}</Text>
    <View style={styles.tags}>
      {item.tags?.map((tag: string, index: number) => (
        <View key={index} style={styles.tag}>
          <Text style={styles.tagText}>{tag}</Text>
        </View>
      ))}
    </View>
  </TouchableOpacity>
));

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

  // Optimization: Memoize filtered posts to avoid recalculation on every render (e.g. typing)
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

  // Optimization: Memoize navigation handler
  const handlePress = useCallback((id: string) => {
    router.push(`/main/posts/${id}`);
  }, [router]);

  // Optimization: Memoize renderItem to prevent FlatList re-renders
  const renderItem = useCallback(({ item }: { item: any }) => (
    <PostItem item={item} onPress={handlePress} />
  ), [handlePress]);

  // Optimization: Memoize key extractor
  const keyExtractor = useCallback((item: any) => item.id, []);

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
        keyExtractor={keyExtractor}
        refreshing={loading}
        onRefresh={fetchPosts}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.center}>
            <Text style={styles.emptyText}>No posts found.</Text>
          </View>
        }
        // Optimization: Performance props for FlatList
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={5}
        removeClippedSubviews={true}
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
  card: {
    backgroundColor: Colors.white,
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
  },
  date: {
    color: Colors.lightText,
    fontSize: 12,
  },
  location: {
    color: Colors.text,
    marginBottom: 5,
  },
  budget: {
    color: Colors.text,
    marginBottom: 5,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginRight: 5,
    marginBottom: 5,
  },
  tagText: {
    fontSize: 12,
    color: Colors.text,
  },
  center: {
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    color: Colors.lightText,
  },
});
