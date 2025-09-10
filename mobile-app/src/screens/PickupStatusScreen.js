import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  Image,
  Modal,
  ScrollView,
} from 'react-native';

const wasteTypes = [
  { name: 'Wet', icon: require('../../assets/wet-waste.png'), isCollected: true },
  { name: 'Dry', icon: require('../../assets/dry-waste.png'), isCollected: true },
  { name: 'Glass', icon: require('../../assets/glass-waste.png'), isCollected: false },
  // Add more waste types here as needed
];

export default function PickupStatusScreen({ navigation }) {
  const [isSkipEnabled, setIsSkipEnabled] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const toggleSwitch = () => {
    if (!isSkipEnabled) {
      setIsModalVisible(true);
    } else {
      setIsSkipEnabled(false);
    }
  };

  const confirmSkip = () => {
    setIsSkipEnabled(true);
    setIsModalVisible(false);
    // Here you would add the logic to inform the backend about skipping the pickup
    alert('Waste pickup skipped for today.');
  };

  const cancelSkip = () => {
    setIsModalVisible(false);
  };

  const handleReportIssue = () => {
    navigation.navigate('Report');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backButtonText}>{'<'}</Text>
        </TouchableOpacity>
        <Text style={styles.headerText}>Pickup Status</Text>
      </View>

      <View style={styles.wasteTypeContainer}>
        {wasteTypes.map((type, index) => (
          <View key={index} style={styles.wasteTypeItem}>
            <Image
              source={type.icon}
              style={[
                styles.wasteTypeIcon,
                !type.isCollected && styles.grayscaleIcon,
              ]}
            />
            <Text style={styles.wasteTypeText}>{type.name}</Text>
          </View>
        ))}
      </View>

      <View style={styles.mapContainer}>
        <Image
          source={require('../../assets/map-placeholder.jpg')}
          style={styles.mapPlaceholder}
        />
      </View>

      <View style={styles.detailsContainer}>
        <View style={styles.detailCard}>
          <Text style={styles.detailTitle}>Arrival time : 10 mins</Text>
          <Text style={styles.detailSubtitle}>September 12</Text>
          <Text style={styles.detailTime}>9.00 - 11.00 am</Text>
        </View>
        <View style={styles.skipCard}>
          <View style={styles.skipCardContent}>
            <Text style={styles.skipIcon}>➡️</Text>
            <Text style={styles.skipText}>Skip today's pickup</Text>
          </View>
          <Switch
            trackColor={{ false: '#767577', true: '#81b0ff' }}
            thumbColor={isSkipEnabled ? '#f5dd4b' : '#f4f3f4'}
            onValueChange={toggleSwitch}
            value={isSkipEnabled}
          />
        </View>
      </View>

      <TouchableOpacity style={styles.reportButton} onPress={handleReportIssue}>
        <Text style={styles.reportButtonText}>⚠️ Report issue</Text>
      </TouchableOpacity>

      <Modal
        animationType="fade"
        transparent={true}
        visible={isModalVisible}
        onRequestClose={cancelSkip}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={styles.modalText}>
              "Are you sure you want to skip waste pickup?"
            </Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.button, styles.buttonYes]}
                onPress={confirmSkip}>
                <Text style={styles.textStyle}>Yes</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, styles.buttonNo]}
                onPress={cancelSkip}>
                <Text style={styles.textStyle}>No</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingTop: 50,
    backgroundColor: '#ffffff',
  },
  backButton: {
    paddingRight: 10,
  },
  backButtonText: {
    fontSize: 24,
    color: '#000',
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ff9800',
  },
  wasteTypeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#ffffff',
    paddingVertical: 10,
  },
  wasteTypeItem: {
    alignItems: 'center',
  },
  wasteTypeIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#6b8e23',
  },
  grayscaleIcon: {
    tintColor: 'lightgray',
    borderColor: 'gray',
  },
  wasteTypeText: {
    color: '#fff',
    marginTop: 5,
  },
  mapContainer: {
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapPlaceholder: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  detailsContainer: {
    padding: 16,
  },
  detailCard: {
    backgroundColor: '#6b8e23',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
  },
  detailTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  detailSubtitle: {
    fontSize: 16,
    color: '#eee',
  },
  detailTime: {
    fontSize: 16,
    color: '#eee',
  },
  skipCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#6b8e23',
    borderRadius: 12,
    padding: 16,
  },
  skipCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  skipIcon: {
    fontSize: 24,
    color: '#fff',
    marginRight: 10,
  },
  skipText: {
    fontSize: 16,
    color: '#fff',
  },
  reportButton: {
    backgroundColor: '#ff9800',
    padding: 15,
    borderRadius: 8,
    marginHorizontal: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  reportButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
    fontSize: 18,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  button: {
    borderRadius: 8,
    padding: 10,
    elevation: 2,
    flex: 1,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  buttonYes: {
    backgroundColor: '#6b8e23',
  },
  buttonNo: {
    backgroundColor: '#ff6347',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
