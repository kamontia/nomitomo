import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../services/firebase';
import { doc, onSnapshot, updateDoc, arrayUnion, arrayRemove, addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { Alert } from 'react-native';

export function useBlockList() {
  const { user } = useAuth();
  const [blockedUsers, setBlockedUsers] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setBlockedUsers([]);
      setLoading(false);
      return;
    }

    const unsub = onSnapshot(doc(db, 'users', user.uid), (doc) => {
      if (doc.exists()) {
        const data = doc.data();
        setBlockedUsers(data.blockedUsers || []);
      }
      setLoading(false);
    });

    return unsub;
  }, [user]);

  const toggleBlockUser = async (targetUserId: string) => {
    if (!user) return;
    const isBlocked = blockedUsers.includes(targetUserId);

    try {
      await updateDoc(doc(db, 'users', user.uid), {
        blockedUsers: isBlocked ? arrayRemove(targetUserId) : arrayUnion(targetUserId)
      });
      Alert.alert(isBlocked ? "Unblocked" : "Blocked", `User has been ${isBlocked ? 'unblocked' : 'blocked'}.`);
    } catch (error: any) {
      Alert.alert("Error", error.message);
    }
  };

  const reportUser = async (targetUserId: string, targetType: 'user' | 'post' | 'message', reason: string) => {
    if (!user) return;
    try {
      await addDoc(collection(db, 'reports'), {
        reporterId: user.uid,
        targetId: targetUserId,
        targetType,
        reason,
        createdAt: serverTimestamp(),
      });
      Alert.alert("Reported", "Thank you for your report. We will investigate.");
    } catch (error: any) {
      Alert.alert("Error", error.message);
    }
  };

  return { blockedUsers, toggleBlockUser, reportUser, loading };
}
