// src/screens/CreateNote.js
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useTheme } from "../context/ThemeContext";
import { createNote } from "../storage/notesStorage";

export default function CreateNote({ navigation }) {
  const { colors } = useTheme();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tagsText, setTagsText] = useState("");
  const [priority, setPriority] = useState("normal");

  const handleSave = async () => {
    if (!title.trim() && !content.trim()) return;

    const tags = tagsText
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const now = new Date().toISOString();

    const note = {
      id: Date.now().toString(),
      title: title.trim() || "Untitled",
      content: content.trim(),
      tags,
      date: now,
      lastEdited: now,
      pinned: false,
      priority,
    };

    await createNote(note);
    navigation.goBack();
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
        placeholder="Title"
        placeholderTextColor={colors.placeholder}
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
        placeholder="Write your note..."
        placeholderTextColor={colors.placeholder}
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
        placeholder="Comma separated (work, uni, todo)"
        placeholderTextColor={colors.placeholder}
        value={tagsText}
        onChangeText={setTagsText}
      />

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

      <TouchableOpacity
        style={[styles.saveBtn, { backgroundColor: colors.accent }]}
        onPress={handleSave}
      >
        <Text style={styles.saveText}>Save note</Text>
      </TouchableOpacity>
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
  saveBtn: {
    marginTop: 8,
    borderRadius: 999,
    paddingVertical: 12,
    alignItems: "center",
  },
  saveText: { color: "#fff", fontWeight: "600", fontSize: 15 },
});
