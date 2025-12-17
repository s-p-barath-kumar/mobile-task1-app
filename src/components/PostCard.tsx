import React, { useContext } from "react";
import { View, Text, StyleSheet } from "react-native";
import { Post } from "../api/postsApi";
import { ThemeContext } from "../context/ThemeContext";

interface Props {
  post: Post;
}

const PostCard: React.FC<Props> = ({ post }) => {
  const { theme } = useContext(ThemeContext); // Get current theme

  return (
    <View style={[styles.card, { backgroundColor: theme.cardBackground }]}>
      <Text style={[styles.title, { color: theme.text }]}>{post.title}</Text>
      <Text style={[styles.body, { color: theme.textSecondary }]}>{post.body}</Text>
    </View>
  );
};

export default PostCard;

const styles = StyleSheet.create({
  card: { 
    padding: 16, 
    borderRadius: 12, 
    marginBottom: 12, 
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  title: { 
    fontSize: 16, 
    fontWeight: "600", 
    marginBottom: 6 
  },
  body: { 
    fontSize: 14
  }
});
