import React, { useContext, useEffect, useState } from "react";
import { View, Text, FlatList, ActivityIndicator, RefreshControl, StyleSheet } from "react-native";
import { ThemeContext } from "../context/ThemeContext";
import { fetchPosts, getCachedPosts, Post } from "../api/postsApi";
import PostCard from "../components/PostCard";

const PostsScreen: React.FC = () => {
  const { theme } = useContext(ThemeContext); // <-- ThemeContext
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [offline, setOffline] = useState<boolean>(false);

  const loadPosts = async () => {
    try {
      setError("");
      setOffline(false);
      const data = await fetchPosts();
      setPosts(data);
    } catch (err) {
      console.log("err", err);
      const cached = await getCachedPosts();
      if (cached.length > 0) {
        setPosts(cached);
        setOffline(true);
      } else {
        setError("Failed to load posts. Please check your internet.");
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadPosts();
  };

  if (loading) {
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" color={theme.buttonBackground} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        <Text style={[styles.error, { color: theme.errorText }]}>{error}</Text>
      </View>
    );
  }

  return (
    <FlatList
      contentContainerStyle={[styles.list, { backgroundColor: theme.background }]}
      data={posts}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <PostCard post={item} />}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      ListHeaderComponent={
        offline ? (
          <Text style={[styles.offline, { color: theme.buttonBackground }]}>
            You are offline. Showing cached data.
          </Text>
        ) : null
      }
    />
  );
};

export default PostsScreen;

const styles = StyleSheet.create({
  center: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center",
    padding: 16
  },
  error: { 
    fontSize: 16, 
    textAlign: "center",
    paddingHorizontal: 12
  },
  list: { 
    padding: 16,
  },
  offline: { 
    fontSize: 14, 
    marginBottom: 12, 
    textAlign: "center",
    fontWeight: "500"
  }
});
