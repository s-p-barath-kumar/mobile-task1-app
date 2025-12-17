import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 5000
});

export interface Post {
  id: number;
  title: string;
  body: string;
}

const STORAGE_KEY = "@cached_posts";

export const fetchPosts = async (): Promise<Post[]> => {
  const response = await api.get<Post[]>("/posts");
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(response.data));
  return response.data;
};

export const getCachedPosts = async (): Promise<Post[]> => {
  const data = await AsyncStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};
