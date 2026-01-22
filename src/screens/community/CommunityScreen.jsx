import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { Card, Title, Paragraph, Button, Chip, FAB, Portal, Text, Searchbar } from 'react-native-paper';
import { format } from 'date-fns';

export default function CommunityScreen({ navigation }) {
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    // TODO: Fetch latest data from Firebase
    setTimeout(() => setRefreshing(false), 2000);
  }, []);

  // Mock data - Replace with Firebase data
  const events = [

  ];

  const announcements = [

  ];

  const allItems = [...events, ...announcements]
    .filter(item => selectedFilter === 'all' || item.type === selectedFilter)
    .filter(item =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => b.date - a.date);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Searchbar
          placeholder="Search events and announcements"
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchBar}
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterContainer}
        >
          <Chip
            selected={selectedFilter === 'all'}
            onPress={() => setSelectedFilter('all')}
            style={styles.chip}
          >
            All
          </Chip>
          <Chip
            selected={selectedFilter === 'event'}
            onPress={() => setSelectedFilter('event')}
            style={styles.chip}
          >
            Events
          </Chip>
          <Chip
            selected={selectedFilter === 'announcement'}
            onPress={() => setSelectedFilter('announcement')}
            style={styles.chip}
          >
            Announcements
          </Chip>
        </ScrollView>
      </View>

      <ScrollView
        style={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {allItems.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No items found</Text>
            <Text style={styles.emptySubtext}>
              {searchQuery ? 'Try adjusting your search' : 'Check back later for updates'}
            </Text>
          </View>
        ) : (
          allItems.map((item) => (
            <Card key={item.id} style={styles.card}>
              <Card.Content>
                <View style={styles.cardHeader}>
                  <Chip
                    mode="outlined"
                    style={[
                      styles.typeChip,
                      item.type === 'event' ? styles.eventChip : styles.announcementChip,
                    ]}
                    textStyle={styles.chipText}
                  >
                    {item.type === 'event' ? 'Event' : 'Announcement'}
                  </Chip>
                  <Text style={styles.date}>
                    {format(item.date, 'MMM dd, yyyy')}
                  </Text>
                </View>

                <Title style={styles.cardTitle}>{item.title}</Title>
                <Paragraph style={styles.cardDescription}>
                  {item.description}
                </Paragraph>

                {item.type === 'event' && (
                  <View style={styles.eventDetails}>
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>Location:</Text>
                      <Text style={styles.detailValue}>{item.location}</Text>
                    </View>
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>Attendees:</Text>
                      <Text style={styles.detailValue}>{item.attendees} registered</Text>
                    </View>
                  </View>
                )}
              </Card.Content>

              {item.type === 'event' && (
                <Card.Actions>
                  <Button
                    mode="contained"
                    onPress={() => {
                      // TODO: Implement RSVP functionality
                      console.log('RSVP to event:', item.id);
                    }}
                  >
                    RSVP
                  </Button>
                  <Button
                    mode="outlined"
                    onPress={() => {
                      // TODO: Navigate to event details
                      console.log('View event details:', item.id);
                    }}
                  >
                    Details
                  </Button>
                </Card.Actions>
              )}
            </Card>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#ffffff',
    paddingTop: 8,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  searchBar: {
    marginHorizontal: 16,
    marginBottom: 12,
    elevation: 0,
  },
  filterContainer: {
    paddingHorizontal: 16,
  },
  chip: {
    marginRight: 8,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  card: {
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  typeChip: {
    height: 28,
  },
  eventChip: {
    backgroundColor: '#e3f2fd',
    borderColor: '#2196f3',
  },
  announcementChip: {
    backgroundColor: '#fff3e0',
    borderColor: '#ff9800',
  },
  chipText: {
    fontSize: 12,
  },
  date: {
    fontSize: 12,
    color: '#666',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    color: '#444',
    marginBottom: 12,
  },
  eventDetails: {
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  detailRow: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  detailLabel: {
    fontWeight: 'bold',
    marginRight: 8,
    color: '#667eea',
  },
  detailValue: {
    color: '#444',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#999',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#bbb',
  },
});
