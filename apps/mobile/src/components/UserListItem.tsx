import { Pressable, Text, StyleSheet } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { formatDob } from "@gymflow/shared";
import type { User } from "@gymflow/shared";

interface Props {
  user: User;
  onPress: () => void;
}

export default function UserListItem({ user, onPress }: Props) {
  return (
    <Pressable onPress={onPress}>
      <Animated.View entering={FadeIn.duration(200)} style={styles.card}>
        <Text style={styles.name}>{user.fullName}</Text>
        <Text style={[styles.role, user.role === "STAFF" ? styles.staff : styles.member]}>
          {user.role}
        </Text>
        <Text style={styles.dob}>
          {user.dateOfBirth ? formatDob(user.dateOfBirth) : "—"}
        </Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
    backgroundColor: "#ffffff",
  },
  name: {
    flex: 1,
    fontSize: 15,
    fontWeight: "bold",
    color: "#111827",
  },
  role: {
    fontSize: 12,
    fontWeight: "600",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    overflow: "hidden",
    marginRight: 12,
  },
  staff: {
    color: "#1d4ed8",
    backgroundColor: "#dbeafe",
  },
  member: {
    color: "#15803d",
    backgroundColor: "#dcfce7",
  },
  dob: {
    fontSize: 13,
    color: "#6b7280",
    minWidth: 88,
    textAlign: "right",
  },
});
