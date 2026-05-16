import { useLayoutEffect } from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Animated, { LinearTransition } from "react-native-reanimated";
import { useUsersStore } from "@gymflow/shared";
import type { RootStackParamList } from "../navigation/RootNavigator";
import UserListItem from "../components/UserListItem";

type Nav = NativeStackNavigationProp<RootStackParamList, "UsersList">;

export default function UsersListScreen() {
  const navigation = useNavigation<Nav>();
  const users = useUsersStore((state) => state.users);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: "Users",
      headerRight: () => (
        <Pressable onPress={() => navigation.navigate("UserForm", { mode: "create" })}>
          <Text style={styles.addButton}>+</Text>
        </Pressable>
      ),
    });
  }, [navigation]);

  return (
    <Animated.FlatList
      data={users}
      keyExtractor={(item) => item.id}
      itemLayoutAnimation={LinearTransition}
      renderItem={({ item }) => (
        <UserListItem
          user={item}
          onPress={() => navigation.navigate("UserForm", { mode: "edit", id: item.id })}
        />
      )}
      ListEmptyComponent={
        <View style={styles.empty}>
          <Text style={styles.emptyText}>No users yet</Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  addButton: {
    fontSize: 24,
    paddingHorizontal: 8,
    color: "#111827",
  },
  empty: {
    alignItems: "center",
    justifyContent: "center",
    padding: 48,
  },
  emptyText: {
    fontSize: 16,
    color: "#6b7280",
  },
});
