import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
  Modal,
  ScrollView,
  PermissionsAndroid,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';

const issues = [
  'Overflowing Bin',
  'Illegal Dumping Site',
  'No Waste Collection',
  'Damaged Bin',
  'Other',
];

export default function ReportScreen({ navigation }) {
  const [issueType, setIssueType] = useState(issues[0]);
  const [description, setDescription] = useState('');
  const [imageUri, setImageUri] = useState(null);
  const [location, setLocation] = useState(null);
  const [locationError, setLocationError] = useState(null);
  const [isPickerVisible, setIsPickerVisible] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setLocationError('Permission to access location was denied');
        return;
      }
    })();
  }, []);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      alert('Sorry, we need camera roll permissions to make this work!');
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const getLocation = async () => {
    try {
      let currentLocation = await Location.getCurrentPositionAsync({});
      setLocation(currentLocation);
      setLocationError(null);
    } catch (error) {
      setLocationError('Could not get location. Please try again.');
    }
  };

  const submitReport = () => {
    if (!imageUri || !location) {
      // You should show a message box here instead of an alert.
      console.warn('Please select an image and a location before submitting.');
      return;
    }
    const report = {
      issueType,
      description,
      imageUri,
      location: {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      },
    };
    console.log('Report Submitted:', report);
    // Here you would send the data to your backend
    alert('Report submitted successfully!');
    // After submission, you might navigate back or reset the form
    // navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backButtonText}>{'<'}</Text>
        </TouchableOpacity>
        <Text style={styles.headerText}>Report issue</Text>
      </View>
      <View style={styles.imageContainer}>
        <Image
          source={imageUri ? { uri: imageUri } : require('../../assets/images.png')}
          style={styles.image}
        />
        <TouchableOpacity style={styles.uploadButton} onPress={pickImage}>
          <Text style={styles.uploadButtonText}>Upload image</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Issue Type</Text>
        <TouchableOpacity style={styles.dropdown} onPress={() => setIsPickerVisible(true)}>
          <Text style={styles.dropdownText}>{issueType}</Text>
        </TouchableOpacity>
        <Modal
          transparent={true}
          visible={isPickerVisible}
          onRequestClose={() => setIsPickerVisible(false)}
        >
          <View style={styles.pickerOverlay}>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={issueType}
                onValueChange={(itemValue) => {
                  setIssueType(itemValue);
                  setIsPickerVisible(false);
                }}
              >
                {issues.map((item, index) => (
                  <Picker.Item key={index} label={item} value={item} />
                ))}
              </Picker>
            </View>
          </View>
        </Modal>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Live Location</Text>
        <TouchableOpacity style={styles.locationButton} onPress={getLocation}>
          <Text style={styles.locationButtonText}>Share location</Text>
        </TouchableOpacity>
        {location && (
          <Text style={styles.locationText}>
            Location: {location.coords.latitude.toFixed(4)}, {location.coords.longitude.toFixed(4)}
          </Text>
        )}
        {locationError && <Text style={styles.errorText}>{locationError}</Text>}
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Comments</Text>
        <TextInput
          style={styles.input}
          placeholder="Describe the issue"
          multiline={true}
          numberOfLines={4}
          onChangeText={setDescription}
          value={description}
        />
      </View>
      <TouchableOpacity style={styles.submitButton} onPress={submitReport}>
        <Text style={styles.submitButtonText}>Submit report</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingTop: 40,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  backButton: {
    paddingRight: 10,
  },
  backButtonText: {
    fontSize: 24,
    color: '#000',
  },
  headerText: {
    fontSize: 30,
    fontWeight: 'bold',
    color: 'orange',
    
  },
  imageContainer: {
    backgroundColor: '#fff',
    padding: 16,
    alignItems: 'center',
    marginBottom: 10,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 10,
  },
  uploadButton: {
    backgroundColor: '#e8f0fe',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#cce2ff',
    width: '100%',
  },
  uploadButtonText: {
    fontSize: 16,
    color: '#007bff',
    marginLeft: 8,
  },
  section: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    
  },
  dropdown: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 15,
    backgroundColor: '#f9f9f9',
  },
  dropdownText: {
    fontSize: 16,
    color: '#333',
  },
  pickerOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  pickerContainer: {
    backgroundColor: '#fff',
  },
  locationButton: {
    backgroundColor: '#e8f0fe',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#cce2ff',
  },
  locationButtonText: {
    fontSize: 16,
    color: '#007bff',
    marginLeft: 8,
  },
  locationText: {
    marginTop: 10,
    fontSize: 14,
    color: '#555',
  },
  errorText: {
    color: 'red',
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    minHeight: 100,
    textAlignVertical: 'top',
    fontSize: 16,
  },
  submitButton: {
    backgroundColor: '#6b8e23',
    padding: 18,
    borderRadius: 8,
    margin: 16,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
