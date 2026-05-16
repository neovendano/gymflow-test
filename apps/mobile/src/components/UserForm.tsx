import { useState, useCallback } from "react";
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import {
  Controller,
  useUserForm,
  toISO,
  formatDob,
} from "@gymflow/shared";
import type { UserFormValues } from "@gymflow/shared";

interface Props {
  mode: "create" | "edit";
  defaultValues?: Partial<UserFormValues>;
  onSubmit: (data: UserFormValues) => void;
  onRemove?: () => void;
}

export default function UserForm({ mode, defaultValues, onSubmit, onRemove }: Props) {
  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useUserForm({ defaultValues });

  const [showPicker, setShowPicker] = useState(false);
  const dobValue = watch("dateOfBirth");

  const handleDateChange = useCallback(
    (_: unknown, date?: Date) => {
      if (Platform.OS === "android") setShowPicker(false);
      if (date) setValue("dateOfBirth", toISO(date), { shouldValidate: true });
    },
    [setValue]
  );

  return (
    <View style={styles.container}>
      <View style={styles.field}>
        <Text style={styles.label}>Full Name</Text>
        <Controller
          control={control}
          name="fullName"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={styles.input}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="Full name"
              returnKeyType="next"
              placeholderTextColor="#9ca3af"
            />
          )}
        />
        {errors.fullName && (
          <Text style={styles.error}>{errors.fullName.message}</Text>
        )}
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Role</Text>
        <Controller
          control={control}
          name="role"
          render={({ field: { value, onChange } }) => (
            <View style={styles.segmentRow}>
              <Pressable
                style={[styles.segment, value === "STAFF" && styles.segmentActiveStaff]}
                onPress={() => onChange("STAFF")}
              >
                <Text
                  style={[
                    styles.segmentText,
                    value === "STAFF" && styles.segmentTextActiveStaff,
                  ]}
                >
                  Staff
                </Text>
              </Pressable>
              <Pressable
                style={[styles.segment, value === "MEMBER" && styles.segmentActiveMember]}
                onPress={() => onChange("MEMBER")}
              >
                <Text
                  style={[
                    styles.segmentText,
                    value === "MEMBER" && styles.segmentTextActiveMember,
                  ]}
                >
                  Member
                </Text>
              </Pressable>
            </View>
          )}
        />
        {errors.role && (
          <Text style={styles.error}>{errors.role.message}</Text>
        )}
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Date of Birth</Text>
        <Pressable style={styles.input} onPress={() => setShowPicker(true)}>
          <Text style={dobValue ? styles.dateText : styles.datePlaceholder}>
            {dobValue ? formatDob(dobValue) : "Date of Birth"}
          </Text>
        </Pressable>
        {showPicker && (
          <DateTimePicker
            mode="date"
            value={dobValue ? new Date(dobValue) : new Date()}
            maximumDate={new Date()}
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={handleDateChange}
          />
        )}
        {errors.dateOfBirth && (
          <Text style={styles.error}>{errors.dateOfBirth.message}</Text>
        )}
      </View>

      <View style={styles.buttons}>
        <Pressable
          style={styles.btnSave}
          onPress={() => handleSubmit(onSubmit)()}
        >
          <Text style={styles.btnText}>Save</Text>
        </Pressable>
        {mode === "edit" && onRemove && (
          <Pressable style={styles.btnRemove} onPress={onRemove}>
            <Text style={styles.btnText}>Remove User</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
  },
  field: {
    gap: 4,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: "#374151",
    marginBottom: 2,
  },
  input: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: "#111827",
    backgroundColor: "#ffffff",
    justifyContent: "center",
  },
  error: {
    fontSize: 13,
    color: "#ef4444",
    marginTop: 2,
  },
  segmentRow: {
    flexDirection: "row",
    gap: 8,
  },
  segment: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: "center",
  },
  segmentText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#6b7280",
  },
  segmentActiveStaff: {
    backgroundColor: "#dbeafe",
    borderColor: "#3b82f6",
  },
  segmentActiveMember: {
    backgroundColor: "#dcfce7",
    borderColor: "#22c55e",
  },
  segmentTextActiveStaff: {
    color: "#1d4ed8",
  },
  segmentTextActiveMember: {
    color: "#15803d",
  },
  dateText: {
    fontSize: 14,
    color: "#111827",
  },
  datePlaceholder: {
    fontSize: 14,
    color: "#9ca3af",
  },
  buttons: {
    flexDirection: "row",
    gap: 12,
    marginTop: 8,
  },
  btnSave: {
    flex: 1,
    backgroundColor: "#2563eb",
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: "center",
  },
  btnRemove: {
    flex: 1,
    backgroundColor: "#dc2626",
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: "center",
  },
  btnText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "600",
  },
});
