import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { auth, db } from '../../services/firebase';
import { PhoneAuthProvider, signInWithCredential } from 'firebase/auth';
import { doc, updateDoc } from 'firebase/firestore';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/Colors';
import { useAuth } from '../../contexts/AuthContext';

export default function PhoneAuthScreen() {
  const { user } = useAuth();
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [confirm, setConfirm] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // Note: For React Native Firebase, we usually use auth().signInWithPhoneNumber(phoneNumber)
  // But since we are using the JS SDK compat in services/firebase.ts for this environment,
  // we would use RecaptchaVerifier etc.
  // Assuming Native SDK (@react-native-firebase/auth) usage in a real native app:
  /*
  import auth from '@react-native-firebase/auth';
  const signInWithPhoneNumber = async (phoneNumber) => {
    const confirmation = await auth().signInWithPhoneNumber(phoneNumber);
    setConfirm(confirmation);
  };
  */

  // For this prototype/mock implementation:
  const handleSendCode = async () => {
    if (!phoneNumber) return;
    setLoading(true);
    try {
      // Mock sending code
      console.log(`Sending code to ${phoneNumber}`);
      Alert.alert("Code Sent", "Mock code is 123456");
      setConfirm({ verificationId: "mock-id" }); // Mock confirmation object
    } catch (error: any) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async () => {
    if (!verificationCode || !user) return;
    setLoading(true);
    try {
      if (verificationCode === "123456") {
        // Mock verification success
        await updateDoc(doc(db, 'users', user.uid), {
          phoneNumber: phoneNumber,
          isVerified: true,
        });
        Alert.alert("Success", "Phone number verified!");
        router.back();
      } else {
        Alert.alert("Error", "Invalid code");
      }
    } catch (error: any) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Phone Verification</Text>

      {!confirm ? (
        <>
          <Text style={styles.label}>Enter Phone Number</Text>
          <TextInput
            style={styles.input}
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            placeholder="+81 90 1234 5678"
            keyboardType="phone-pad"
          />
          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleSendCode}
            disabled={loading}
          >
            <Text style={styles.buttonText}>Send Code</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <Text style={styles.label}>Enter Verification Code</Text>
          <TextInput
            style={styles.input}
            value={verificationCode}
            onChangeText={setVerificationCode}
            placeholder="123456"
            keyboardType="number-pad"
          />
          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleVerifyCode}
            disabled={loading}
          >
            <Text style={styles.buttonText}>Verify</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: Colors.background,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
    color: Colors.primary,
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 10,
    color: Colors.text,
  },
  input: {
    backgroundColor: Colors.white,
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  button: {
    backgroundColor: Colors.primary,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: Colors.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
});
