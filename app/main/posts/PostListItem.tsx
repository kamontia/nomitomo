import React, { memo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '../../../constants/Colors';
import { format } from 'date-fns';

interface PostListItemProps {
  post: any;
}

// Memoized to prevent re-renders when parent state changes (e.g. search filter)
const PostListItem = memo(({ post }: PostListItemProps) => {
  const router = useRouter();

  const handlePress = () => {
    router.push(`/main/posts/${post.id}`);
  };

  return (
    <TouchableOpacity style={styles.card} onPress={handlePress}>
      <View style={styles.cardHeader}>
        <Text style={styles.title}>{post.title}</Text>
        <Text style={styles.date}>
          {post.datetime?.seconds
            ? format(new Date(post.datetime.seconds * 1000), 'MM/dd HH:mm')
            : '-'}
        </Text>
      </View>
      <Text style={styles.location}>📍 {post.locationName}</Text>
      <Text style={styles.budget}>💰 {post.budget}</Text>
      <View style={styles.tags}>
        {post.tags?.map((tag: string, index: number) => (
          <View key={index} style={styles.tag}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        ))}
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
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
});

export default PostListItem;
