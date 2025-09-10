import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { Picker } from '@react-native-picker/picker';

const drives = [
  {
    id: '1',
    title: 'Beach clean-Up Drive',
    date: 'Sep 12',
    time: '7.00 AM - 11.00 AM',
    location: 'Ward 2',
    organizer: 'ABC NGO',
    participants: 75,
    capacity: 100,
  },
  {
    id: '2',
    title: 'River bank cleaning Drive',
    date: 'Nov 10',
    time: '8.00 AM - 12.00 AM',
    location: 'Ward 5',
    organizer: 'ULB',
    participants: 50,
    capacity: 100,
  },
  {
    id: '3',
    title: 'Park clean-up drive',
    date: 'Nov 25',
    time: '9.00 AM - 1.00 PM',
    location: 'Ward 1',
    organizer: 'Green City',
    participants: 30,
    capacity: 50,
  },
];

const DriveCard = ({ drive }) => (
  <View style={cardStyles.card}>
    <Text style={cardStyles.date}>{drive.date}</Text>
    <Text style={cardStyles.title}>{drive.title}</Text>
    <Text style={cardStyles.time}>{drive.time}</Text>
    <View style={cardStyles.infoContainer}>
      <View style={cardStyles.infoRow}>
        <Text style={cardStyles.icon}>📍</Text>
        <Text style={cardStyles.text}>{drive.location}</Text>
      </View>
      <View style={cardStyles.infoRow}>
        <Text style={cardStyles.icon}>📄</Text>
        <Text style={cardStyles.text}>{drive.organizer}</Text>
      </View>
      <View style={cardStyles.infoRow}>
        <Text style={cardStyles.icon}>♻️</Text>
        <Text style={cardStyles.text}>{drive.participants}/{drive.capacity}</Text>
      </View>
      <TouchableOpacity style={cardStyles.joinButton}>
        <Text style={cardStyles.joinButtonText}>Join Drive</Text>
      </TouchableOpacity>
    </View>
  </View>
);

const cardStyles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 8,
  },
  date: {
    fontSize: 14,
    color: '#6b8e23',
    fontWeight: 'bold',
  },
  time: {
    fontSize: 14,
    color: '#777',
    marginBottom: 10,
  },
  infoContainer: {
    marginTop: 10,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  icon: {
    fontSize: 16,
    marginRight: 8,
    color: '#555',
  },
  text: {
    fontSize: 14,
    color: '#555',
  },
  joinButton: {
    backgroundColor: '#6b8e23',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  joinButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default function DrivesScreen({ navigation }) {
  const [selectedFilter, setSelectedFilter] = useState('Upcoming');

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>&lt;</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Clean-Up Drives</Text>
        <TouchableOpacity>
          <Text style={styles.notificationIcon}>🔔</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchBar}
          placeholder="Search by locations, drives"
        />
        <Picker
          selectedValue={selectedFilter}
          style={styles.picker}
          onValueChange={(itemValue, itemIndex) =>
            setSelectedFilter(itemValue)
          }>
          <Picker.Item label="Upcoming" value="Upcoming" />
          <Picker.Item label="Past" value="Past" />
        </Picker>
      </View>
      <ScrollView style={styles.scrollView}>
        {drives.map(drive => (
          <DriveCard key={drive.id} drive={drive} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f7',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    paddingTop: 50,
    backgroundColor: '#fff',
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  backButton: {
    fontSize: 24,
    color: '#666',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  notificationIcon: {
    fontSize: 24,
    color: '#666',
  },
  searchContainer: {
    padding: 16,
    backgroundColor: '#fff',
    marginBottom: 10,
  },
  searchBar: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },
  picker: {
    height: 50,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
});
