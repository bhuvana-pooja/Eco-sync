import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, Image, TouchableOpacity, Modal, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { PieChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width;

const data = [
  {
    name: 'Treated',
    population: 60,
    color: '#4CAF50',
    legendFontColor: '#7F7F7F',
    legendFontSize: 15,
  },
  {
    name: 'Not Treated',
    population: 30,
    color: '#FF9800',
    legendFontColor: '#7F7F7F',
    legendFontSize: 15,
  },
  {
    name: 'Yet to be',
    population: 10,
    color: '#FFC107',
    legendFontColor: '#7F7F7F',
    legendFontSize: 15,
  },
];

const chartConfig = {
  backgroundColor: '#ffffff',
  backgroundGradientFrom: '#ffffff',
  backgroundGradientTo: '#ffffff',
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  style: {
    borderRadius: 16,
  },
};

function HomeScreen() {
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);

  const handleRegisterPress = (workshopName) => {
    // Replace with a custom modal or message box
    alert(`Registered for ${workshopName}!`);
  };

  const navigateToPage = (pageName) => {
    setModalVisible(false);
    navigation.navigate(pageName);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setModalVisible(true)}>
            <MaterialCommunityIcons name="menu" size={30} color="#000" />
          </TouchableOpacity>
        </View>

        <View style={styles.topContainer}>
          <View style={styles.textContainer}>
            <Text style={styles.helloText}>Hello!!!</Text>
            <Text style={styles.sloganText}>Every small step you take keeps our city clean.</Text>
          </View>
          <Image
            source={require('../../assets/clean.png')}
            style={styles.illustration}
          />
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.pointsCard}>
            <MaterialCommunityIcons name="star-circle" size={50} color="#FFD700" />
            <Text style={styles.pointsText}>350 Points</Text>
          </View>
          <View style={styles.chartCard}>
            <Text style={styles.chartTitle}>Waste Management Statistics</Text>
            <PieChart
              data={data}
              width={screenWidth - 80}
              height={220}
              chartConfig={chartConfig}
              accessor="population"
              backgroundColor="transparent"
              paddingLeft="15"
              absolute
            />
          </View>
        </View>

        <Text style={styles.sectionTitle}>Workshop</Text>

        <View style={styles.workshopCard}>
          <Text style={styles.workshopTitle}>Waste Segregation</Text>
          <Text style={styles.workshopDetail}>
            <MaterialCommunityIcons name="calendar-range" size={16} color="#444" /> Date: 12th Sept, 4 PM
          </Text>
          <Text style={styles.workshopDetail}>
            <MaterialCommunityIcons name="map-marker-outline" size={16} color="#444" /> Venue: Online (Zoom link provided)
          </Text>
          <Text style={styles.workshopDetail}>
            <MaterialCommunityIcons name="note-text-outline" size={16} color="#444" /> Description: Learn the difference between dry, wet.....
          </Text>
          <TouchableOpacity onPress={() => handleRegisterPress('Waste Segregation')}>
            <Text style={styles.learnMore}>Learn more</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.registerButton} onPress={() => handleRegisterPress('Waste Segregation')}>
            <Text style={styles.registerText}>Register</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.workshopCard}>
          <Text style={styles.workshopTitle}>Composting Basics</Text>
          <Text style={styles.workshopDetail}>
            <MaterialCommunityIcons name="calendar-range" size={16} color="#444" /> Date: 16th Sept, 11 AM
          </Text>
          <Text style={styles.workshopDetail}>
            <MaterialCommunityIcons name="map-marker-outline" size={16} color="#444" /> Venue: Local Eco-Center / Online
          </Text>
          <Text style={styles.workshopDetail}>
            <MaterialCommunityIcons name="note-text-outline" size={16} color="#444" /> Description: Step-by-step guide to composting using household waste.
          </Text>
          <TouchableOpacity onPress={() => handleRegisterPress('Composting Basics')}>
            <Text style={styles.learnMore}>Learn more</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.registerButton} onPress={() => handleRegisterPress('Composting Basics')}>
            <Text style={styles.registerText}>Register</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.workshopCard}>
          <Text style={styles.workshopTitle}>Recycling Techniques</Text>
          <Text style={styles.workshopDetail}>
            <MaterialCommunityIcons name="calendar-range" size={16} color="#444" /> Date: 22nd Sept, 4 PM
          </Text>
          <Text style={styles.workshopDetail}>
            <MaterialCommunityIcons name="map-marker-outline" size={16} color="#444" /> Venue: Eco-Park Center
          </Text>
          <Text style={styles.workshopDetail}>
            <MaterialCommunityIcons name="note-text-outline" size={16} color="#444" /> Description: Discover how your recycling waste in this workshop.
          </Text>
          <TouchableOpacity onPress={() => handleRegisterPress('Recycling Techniques')}>
            <Text style={styles.learnMore}>Learn more</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.registerButton} onPress={() => handleRegisterPress('Recycling Techniques')}>
            <Text style={styles.registerText}>Register</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}
      >
        <Pressable 
          style={styles.modalOverlay} 
          onPress={() => setModalVisible(false)}
        >
          <View style={styles.modalView} onStartShouldSetResponder={() => true}>
            <TouchableOpacity 
              style={styles.modalItem} 
              onPress={() => navigateToPage('Report')}
            >
              <Ionicons name="document-text-outline" size={24} color="#333" />
              <Text style={styles.modalItemText}>Report</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.modalItem} 
              onPress={() => navigateToPage('Drives')}
            >
              <Ionicons name="car-outline" size={24} color="#333" />
              <Text style={styles.modalItemText}>Drives</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.modalItem} 
              onPress={() => navigateToPage('PickupStatus')}
            >
              <Ionicons name="location-outline" size={24} color="#333" />
              <Text style={styles.modalItemText}>Pickup Status</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f7',
  },
  scrollContainer: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    width: '100%',
    marginBottom: 20,
  },
  topContainer: {
    backgroundColor: '#e8f5e9',
    padding: 20,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  textContainer: {
    flex: 1,
    paddingRight: 10,
  },
  helloText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#388e3c',
  },
  sloganText: {
    fontSize: 14,
    color: '#555',
    flexShrink: 1,
  },
  illustration: {
    width: 100,
    height: 100,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  pointsCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    width: '30%',
  },
  pointsText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 5,
  },
  chartCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    width: '65%',
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  workshopCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    marginBottom: 15,
  },
  workshopTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6b8e23',
    marginBottom: 5,
  },
  workshopDetail: {
    fontSize: 14,
    color: '#555',
    marginBottom: 5,
  },
  learnMore: {
    color: '#388e3c',
    fontWeight: 'bold',
    marginTop: 10,
  },
  registerButton: {
    backgroundColor: '#6b8e23',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 15,
  },
  registerText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalView: {
    width: '70%',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 25,
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    marginTop: 60,
    marginLeft: 10,
  },
  modalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  modalItemText: {
    fontSize: 18,
    marginLeft: 10,
  },
});

export default HomeScreen;
