// src/screens/EditNote.js
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Switch,
} from "react-native";
import { useTheme } from "../context/ThemeContext";
import { updateNote, deleteNote } from "../storage/notesStorage";

export default function EditNote({ route, navigation }) {
  const { colors } = useTheme();
  const { note } = route.params;

  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [tagsText, setTagsText] = useState((note.tags || []).join(", "));
  const [isPinned, setIsPinned] = useState(!!note.pinned);
  const [priority, setPriority] = useState(note.priority || "normal");

  const handleUpdate = async () => {
    const tags = tagsText
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    await updateNote(note.id, {
      title: title.trim() || "Untitled",
      content: content.trim(),
      tags,
      pinned: isPinned,
      priority,
      lastEdited: new Date().toISOString(),
    });

    navigation.goBack();
  };

  const handleDelete = () => {
    Alert.alert("Delete note", "Are you sure you want to delete this note?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          await deleteNote(note.id);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.label, { color: colors.text }]}>Title</Text>
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: colors.inputBg,
            color: colors.text,
            borderColor: colors.border,
          },
        ]}
        value={title}
        onChangeText={setTitle}
      />

      <Text style={[styles.label, { color: colors.text }]}>Content</Text>
      <TextInput
        style={[
          styles.input,
          styles.multiline,
          {
            backgroundColor: colors.inputBg,
            color: colors.text,
            borderColor: colors.border,
          },
        ]}
        value={content}
        onChangeText={setContent}
        multiline
      />
      <Text
        style={{
          color: colors.secondaryText,
          fontSize: 12,
          marginBottom: 8,
        }}
      >
        {content.length} characters
      </Text>

      <Text style={[styles.label, { color: colors.text }]}>Tags</Text>
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: colors.inputBg,
            color: colors.text,
            borderColor: colors.border,
          },
        ]}
        value={tagsText}
        onChangeText={setTagsText}
      />

      {/* Pin toggle */}
      <View style={styles.pinRow}>
        <Text style={{ color: colors.text, fontSize: 14 }}>Pinned</Text>
        <Switch
          value={isPinned}
          onValueChange={setIsPinned}
          thumbColor="#ffffff"
          trackColor={{ false: "#9ca3af", true: "#4f46e5" }}
        />
      </View>

      {/* Priority selector */}
      <Text style={[styles.label, { color: colors.text, marginTop: 4 }]}>
        Priority
      </Text>
      <View style={styles.priorityRow}>
        <PriorityButton
          label="Low"
          value="low"
          activeValue={priority}
          onPress={setPriority}
          colors={colors}
        />
        <PriorityButton
          label="Normal"
          value="normal"
          activeValue={priority}
          onPress={setPriority}
          colors={colors}
        />
        <PriorityButton
          label="High"
          value="high"
          activeValue={priority}
          onPress={setPriority}
          colors={colors}
        />
      </View>

      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.deleteBtn, { borderColor: colors.danger }]}
          onPress={handleDelete}
        >
          <Text style={[styles.deleteText, { color: colors.danger }]}>
            Delete
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.saveBtn, { backgroundColor: colors.accent }]}
          onPress={handleUpdate}
        >
          <Text style={styles.saveText}>Update note</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function PriorityButton({ label, value, activeValue, onPress, colors }) {
  const active = value === activeValue;
  return (
    <TouchableOpacity
      onPress={() => onPress(value)}
      style={[
        styles.priorityBtn,
        {
          backgroundColor: active ? colors.accent : colors.inputBg,
          borderColor: active ? colors.accent : colors.border,
        },
      ]}
    >
      <Text
        style={{
          color: active ? "#ffffff" : colors.secondaryText,
          fontSize: 13,
          fontWeight: "500",
        }}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  label: { fontSize: 14, marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
    fontSize: 14,
  },
  multiline: { minHeight: 120, textAlignVertical: "top" },
  pinRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
    marginTop: 4,
  },
  priorityRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  priorityBtn: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 999,
    paddingVertical: 8,
    alignItems: "center",
    marginRight: 8,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  deleteBtn: {
    borderWidth: 1,
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 18,
  },
  deleteText: { fontWeight: "600" },
  saveBtn: {
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 22,
  },
  saveText: { color: "#fff", fontWeight: "600", fontSize: 15 },
});
