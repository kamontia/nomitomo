import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { db } from '../../../services/firebase';
import { doc, getDoc, collection, addDoc, serverTimestamp, query, where, getDocs } from 'firebase/firestore';
import { useAuth } from '../../../contexts/AuthContext';
import { Colors } from '../../../constants/Colors';
import { format } from 'date-fns';
import { useBlockList } from '../../../hooks/useBlockList';
import * as Linking from 'expo-linking';

export default function PostDetailScreen() {
  const { id } = useLocalSearchParams();
  const { user } = useAuth();
  const router = useRouter();
  const [post, setPost] = useState<any>(null);
  const [author, setAuthor] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { toggleBlockUser, reportUser, blockedUsers } = useBlockList();

  useEffect(() => {
    const fetchPost = async () => {
      if (!id) return;
      try {
        const postDoc = await getDoc(doc(db, 'posts', id as string));
        if (postDoc.exists()) {
          const postData = postDoc.data();
          setPost(postData);

          if (postData.authorId) {
            const authorDoc = await getDoc(doc(db, 'users', postData.authorId));
            if (authorDoc.exists()) {
              setAuthor(authorDoc.data());
            }
          }
        }
      } catch (error) {
        console.error('Error fetching post:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id]);

  const handleMessage = async () => {
    if (!user || !post) return;
    if (user.uid === post.authorId) {
      Alert.alert("Info", "You are the author of this post.");
      return;
    }
    if (blockedUsers.includes(post.authorId)) {
      Alert.alert("Blocked", "You have blocked this user.");
      return;
    }

    try {
      // Check if chat room already exists
      const q = query(
        collection(db, 'chatRooms'),
        where('participants', 'array-contains', user.uid)
      );
      const snapshot = await getDocs(q);
      let existingRoomId = null;

      // Filter locally for the other participant
      snapshot.forEach(doc => {
        const data = doc.data();
        if (data.participants.includes(post.authorId)) {
          existingRoomId = doc.id;
        }
      });

      if (existingRoomId) {
        router.push(`/main/messages/${existingRoomId}`);
      } else {
        const docRef = await addDoc(collection(db, 'chatRooms'), {
          participants: [user.uid, post.authorId],
          updatedAt: serverTimestamp(),
          lastMessage: 'Chat started',
        });
        router.push(`/main/messages/${docRef.id}`);
      }

    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  if (loading) return <View style={styles.center}><Text>Loading...</Text></View>;
  if (!post) return <View style={styles.center}><Text>Post not found.</Text></View>;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{post.title}</Text>
        <Text style={styles.date}>
          {post.datetime?.seconds ? format(new Date(post.datetime.seconds * 1000), 'yyyy/MM/dd HH:mm') : '-'}
        </Text>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Location:</Text>
          <Text style={styles.value}>{post.locationName}</Text>
        </View>
        {post.shopUrl && (
          <View style={styles.infoRow}>
            <Text style={styles.label}>URL:</Text>
            <TouchableOpacity onPress={() => Linking.openURL(post.shopUrl)}>
              <Text style={[styles.value, styles.link]}>{post.shopUrl}</Text>
            </TouchableOpacity>
          </View>
        )}
        <View style={styles.infoRow}>
          <Text style={styles.label}>Budget:</Text>
          <Text style={styles.value}>{post.budget}</Text>
        </View>

        <Text style={styles.description}>{post.description}</Text>

        <View style={styles.tags}>
          {post.tags?.map((tag: string, index: number) => (
            <View key={index} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.authorSection}>
        <Text style={styles.sectionTitle}>Organizer</Text>
        <Text style={styles.authorName}>{author?.displayName || 'Unknown'}</Text>
        <Text style={styles.authorBio}>{author?.bio}</Text>
        {user?.uid !== post.authorId && (
          <View style={styles.actionButtons}>
            <TouchableOpacity
              onPress={() => toggleBlockUser(post.authorId)}
              style={styles.textButton}
            >
              <Text style={styles.textButtonText}>
                {blockedUsers.includes(post.authorId) ? 'Unblock' : 'Block'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                Alert.prompt("Report Reason", "Please describe the issue", (text) => {
                  if (text) reportUser(post.authorId, 'user', text);
                });
              }}
              style={styles.textButton}
            >
              <Text style={[styles.textButtonText, { color: Colors.error }]}>Report</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <TouchableOpacity style={styles.messageButton} onPress={handleMessage}>
        <Text style={styles.messageButtonText}>Send Message</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 10,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: Colors.white,
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  date: {
    color: Colors.primary,
    fontWeight: 'bold',
    marginBottom: 20,
    fontSize: 16,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  label: {
    width: 80,
    fontWeight: 'bold',
    color: Colors.lightText,
  },
  value: {
    flex: 1,
    color: Colors.text,
  },
  link: {
    color: Colors.primary,
    textDecorationLine: 'underline',
  },
  description: {
    marginTop: 10,
    lineHeight: 24,
    color: Colors.text,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 20,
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
  authorSection: {
    backgroundColor: Colors.white,
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 10,
  },
  authorName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  authorBio: {
    color: Colors.lightText,
  },
  messageButton: {
    backgroundColor: Colors.primary,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 40,
  },
  messageButtonText: {
    color: Colors.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
  actionButtons: {
    flexDirection: 'row',
    marginTop: 10,
    gap: 15,
  },
  textButton: {
    padding: 5,
  },
  textButtonText: {
    color: Colors.lightText,
    fontSize: 14,
  },
});
