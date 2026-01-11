import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Dimensions, Alert, Switch, Modal, TextInput, TouchableOpacity } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import * as Location from 'expo-location';
import { useAuth } from '../../../contexts/AuthContext';
import { db } from '../../../services/firebase';
import { doc, updateDoc, GeoPoint, collection, query, where, getDocs } from 'firebase/firestore';
import { Colors } from '../../../constants/Colors';
import { useRouter } from 'expo-router';

export default function MapScreen() {
  const { user } = useAuth();
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isActive, setIsActive] = useState(false);
  const [nearbyUsers, setNearbyUsers] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permission to access location was denied');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setLocation(location);
    })();
  }, []);

  const [showStatusModal, setShowStatusModal] = useState(false);
  const [statusDetail, setStatusDetail] = useState('now');
  const [statusComment, setStatusComment] = useState('');

  const toggleSwitch = async (value: boolean) => {
    if (!user || !location) {
      Alert.alert('Error', 'Location not available');
      return;
    }

    if (value) {
      setShowStatusModal(true);
    } else {
      updateStatus(false);
    }
  };

  const updateStatus = async (active: boolean) => {
    if (!user || !location) return;
    setIsActive(active);
    setShowStatusModal(false);

    try {
      await updateDoc(doc(db, 'users', user.uid), {
        isActive: active,
        location: new GeoPoint(location.coords.latitude, location.coords.longitude),
        statusDetail: active ? statusDetail : null,
        statusComment: active ? statusComment : null,
      });

      if (active) {
        fetchNearbyUsers();
      } else {
        setNearbyUsers([]);
      }
    } catch (error) {
      console.error(error);
      setIsActive(!active); // revert
    }
  };

  const fetchNearbyUsers = async () => {
    // In a real app, use GeoFirestore or Geohashing for radius queries.
    // For this prototype, we'll fetch all active users and filter client-side (not scalable).
    try {
      const q = query(collection(db, 'users'), where('isActive', '==', true));
      const snapshot = await getDocs(q);
      const users: any[] = [];
      snapshot.forEach(doc => {
        if (doc.id !== user?.uid) {
          users.push({ id: doc.id, ...doc.data() });
        }
      });
      setNearbyUsers(users);
    } catch (error) {
      console.error(error);
    }
  };

  if (!location) {
    return (
      <View style={styles.center}>
        <Text>{errorMsg || 'Loading map...'}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
        showsUserLocation
      >
        {nearbyUsers.map(u => (
          <Marker
            key={u.id}
            coordinate={{
              latitude: u.location.latitude,
              longitude: u.location.longitude,
            }}
            title={u.displayName}
            description={`${u.statusComment || ''} (${u.statusDetail || 'now'})`}
            onCalloutPress={() => {
              router.push(`/main/messages/${u.id}`);
            }}
          />
        ))}
      </MapView>

      <View style={styles.controlPanel}>
        <Text style={styles.label}>I want to drink now!</Text>
        <Switch
          trackColor={{ false: "#767577", true: Colors.secondary }}
          thumbColor={isActive ? Colors.primary : "#f4f3f4"}
          onValueChange={toggleSwitch}
          value={isActive}
        />
      </View>

      <Modal
        visible={showStatusModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowStatusModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Status Details</Text>

            <Text style={styles.label}>When?</Text>
            <View style={styles.options}>
              {['now', '20:00~', 'light', 'all night'].map((opt) => (
                <TouchableOpacity
                  key={opt}
                  style={[styles.optionButton, statusDetail === opt && styles.optionSelected]}
                  onPress={() => setStatusDetail(opt)}
                >
                  <Text style={[styles.optionText, statusDetail === opt && styles.optionTextSelected]}>{opt}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.label}>Comment</Text>
            <TextInput
              style={styles.input}
              value={statusComment}
              onChangeText={setStatusComment}
              placeholder="Looking for beer buddies!"
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => toggleSwitch(false)}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.confirmButton} onPress={() => updateStatus(true)}>
                <Text style={styles.confirmButtonText}>Start</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlPanel: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
    backgroundColor: Colors.white,
    padding: 20,
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: Colors.white,
    padding: 20,
    borderRadius: 15,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
    marginTop: 10,
  },
  optionButton: {
    padding: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 10,
  },
  optionSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  optionText: {
    color: Colors.text,
  },
  optionTextSelected: {
    color: Colors.white,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    borderRadius: 8,
    marginBottom: 20,
    marginTop: 10,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cancelButton: {
    padding: 15,
  },
  cancelButtonText: {
    color: Colors.lightText,
  },
  confirmButton: {
    backgroundColor: Colors.primary,
    padding: 15,
    borderRadius: 10,
    width: '40%',
    alignItems: 'center',
  },
  confirmButtonText: {
    color: Colors.white,
    fontWeight: 'bold',
  },
});
