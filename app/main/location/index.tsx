import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Dimensions, Alert, Switch } from 'react-native';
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

  const toggleSwitch = async () => {
    if (!user || !location) {
      Alert.alert('Error', 'Location not available');
      return;
    }

    const newState = !isActive;
    setIsActive(newState);

    try {
      await updateDoc(doc(db, 'users', user.uid), {
        isActive: newState,
        location: new GeoPoint(location.coords.latitude, location.coords.longitude),
      });

      if (newState) {
        fetchNearbyUsers();
      } else {
        setNearbyUsers([]);
      }
    } catch (error) {
      console.error(error);
      setIsActive(!newState); // revert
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
            description={u.bio}
            onCalloutPress={() => {
              // Navigate to user profile or start chat
              // Ideally show a modal first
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
});
