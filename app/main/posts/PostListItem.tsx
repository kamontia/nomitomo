import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { format } from 'date-fns';
import { useRouter } from 'expo-router';
import { Colors } from '../../../constants/Colors';

export interface Post {
  id: string;
  title: string;
  datetime?: { seconds: number };
  locationName?: string;
  budget?: string;
  tags?: string[];
}

interface PostListItemProps {
  item: Post;
}

const PostListItem = React.memo(({ item }: PostListItemProps) => {
  const router = useRouter();

  const handlePress = () => {
    router.push(`/main/posts/${item.id}`);
  };

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={handlePress}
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
