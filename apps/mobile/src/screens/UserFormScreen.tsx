import { useCallback, useEffect, useLayoutEffect } from "react";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import type { RouteProp } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useUsersStore } from "@gymflow/shared";
import type { UserFormValues } from "@gymflow/shared";
import type { RootStackParamList } from "../navigation/RootNavigator";
import UserForm from "../components/UserForm";

type Nav = NativeStackNavigationProp<RootStackParamList, "UserForm">;
type Route = RouteProp<RootStackParamList, "UserForm">;

export default function UserFormScreen() {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();

  const { mode } = route.params;
  const id = route.params.mode === "edit" ? route.params.id : undefined;

  const create = useUsersStore((state) => state.create);
  const update = useUsersStore((state) => state.update);
  const remove = useUsersStore((state) => state.remove);
  const getById = useUsersStore((state) => state.getById);

  const user = id ? getById(id) : undefined;

  const handleRemove = useCallback(() => {
    if (id) {
      remove(id);
      navigation.goBack();
    }
  }, [id, remove, navigation]);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: mode === "create" ? "New User" : "Edit User",
      ...(mode === "edit" && {
        headerRight: () => (
          <Pressable onPress={handleRemove}>
            <Text style={styles.deleteButton}>Delete</Text>
          </Pressable>
        ),
      }),
    });
  }, [navigation, mode, handleRemove]);

  useEffect(() => {
    if (mode === "edit" && !user) {
      navigation.goBack();
    }
  }, []);

  if (mode === "edit" && !user) {
    return null;
  }

  const handleSubmit = (data: UserFormValues) => {
    if (mode === "edit" && id) {
      update(id, data);
    } else {
      create(data);
    }
    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <UserForm
        mode={mode}
        defaultValues={user}
        onSubmit={handleSubmit}
        onRemove={mode === "edit" ? handleRemove : undefined}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  deleteButton: {
    color: "#dc2626",
    fontWeight: "600",
    fontSize: 15,
  },
});
