import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useAuth } from '../../../contexts/AuthContext';
import { db } from '../../../services/firebase';
import { collection, query, where, onSnapshot, getDoc, doc } from 'firebase/firestore';
import { useRouter } from 'expo-router';
import { Colors } from '../../../constants/Colors';
import { format } from 'date-fns';

export default function ChatListScreen() {
  const { user } = useAuth();
  const [chatRooms, setChatRooms] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    if (!user) return;
    const q = query(
      collection(db, 'chatRooms'),
      where('participants', 'array-contains', user.uid)
    );

    let isMounted = true;
    const unsubscribe = onSnapshot(q, async (snapshot) => {
      // Fetch all user details in parallel to avoid N+1 waterfall
      const roomPromises = snapshot.docs.map(async (docSnap) => {
        const data = docSnap.data();
        const otherUserId = data.participants.find((uid: string) => uid !== user.uid);
        let otherUser: any = { displayName: 'Unknown' };

        if (otherUserId) {
          try {
            const userDoc = await getDoc(doc(db, 'users', otherUserId));
            if (userDoc.exists()) {
              otherUser = userDoc.data();
            }
          } catch (e) {
            console.error(e);
          }
        }

        return {
          id: docSnap.id,
          ...data,
          otherUser,
        };
      });

      const rooms = await Promise.all(roomPromises);
      rooms.sort((a, b) => (b.updatedAt?.seconds || 0) - (a.updatedAt?.seconds || 0));

      if (isMounted) {
        setChatRooms(rooms);
      }
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, [user]);

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => router.push(`/main/messages/${item.id}`)}
    >
      <Image
        source={{ uri: item.otherUser?.photoURL || 'https://via.placeholder.com/50' }}
        style={styles.avatar}
      />
      <View style={styles.info}>
        <View style={styles.header}>
          <Text style={styles.name}>{item.otherUser?.displayName}</Text>
          <Text style={styles.time}>
            {item.updatedAt?.seconds ? format(new Date(item.updatedAt.seconds * 1000), 'MM/dd HH:mm') : ''}
          </Text>
        </View>
        <Text style={styles.lastMessage} numberOfLines={1}>{item.lastMessage}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={chatRooms}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        ListEmptyComponent={
          <View style={styles.center}>
            <Text style={styles.emptyText}>No messages yet.</Text>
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
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
  },
  item: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 15,
  },
  info: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  time: {
    fontSize: 12,
    color: Colors.lightText,
  },
  lastMessage: {
    color: Colors.lightText,
  },
  emptyText: {
    color: Colors.lightText,
  },
});
