import { createNativeStackNavigator } from "@react-navigation/native-stack";
import UsersListScreen from "../screens/UsersListScreen";
import UserFormScreen from "../screens/UserFormScreen";

export type RootStackParamList = {
  UsersList: undefined;
  UserForm: { mode: "create" } | { mode: "edit"; id: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="UsersList" component={UsersListScreen} options={{ title: "Users" }} />
      <Stack.Screen name="UserForm" component={UserFormScreen} options={{ title: "User" }} />
    </Stack.Navigator>
  );
}
