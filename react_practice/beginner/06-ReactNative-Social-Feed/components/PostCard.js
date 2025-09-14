import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const PostCard = ({ post }) => {
  return (
    <View style={styles.cardContainer}>
      <Text style={styles.cardTitle}>{post.title}</Text>
      <Text style={styles.cardBody}>{post.body}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#1e1e1e',
    borderRadius: 8,
    padding: 15,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: '#333',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
    textTransform: 'capitalize',
  },
  cardBody: {
    fontSize: 14,
    color: '#ccc',
  },
});

export default PostCard;
