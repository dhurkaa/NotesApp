// src/screens/HomeScreen.js
import React, { useCallback, useState, useMemo } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Switch,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { useTheme } from "../context/ThemeContext";
import { loadNotes, deleteNote, updateNote } from "../storage/notesStorage";
import NoteItem from "../components/NoteItem";

export default function HomeScreen({ navigation }) {
  const { colors, isDark, toggleTheme } = useTheme();
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState(null);

  // Load notes when screen focused
  useFocusEffect(
    useCallback(() => {
      (async () => {
        const loaded = await loadNotes();
        setNotes(loaded);
      })();
    }, [])
  );

  // Unique tags for filter bar
  const allTags = useMemo(() => {
    const set = new Set();
    notes.forEach((n) => (n.tags || []).forEach((t) => set.add(t)));
    return Array.from(set);
  }, [notes]);

  // Stats
  const stats = useMemo(() => {
    const total = notes.length;
    const pinned = notes.filter((n) => n.pinned).length;
    const high = notes.filter((n) => (n.priority || "normal") === "high").length;
    return { total, pinned, high };
  }, [notes]);

  // Filter & sort notes
  const sortedNotes = useMemo(() => {
    const q = search.toLowerCase();

    const filtered = notes.filter((n) => {
      if (activeTag && !(n.tags || []).includes(activeTag)) return false;
      if (!q) return true;
      const text =
        `${n.title} ${n.content} ${(n.tags || []).join(" ")}`.toLowerCase();
      return text.includes(q);
    });

    return [...filtered].sort((a, b) => {
      // 1) Pinned first
      if (!!a.pinned !== !!b.pinned) {
        return a.pinned ? -1 : 1;
      }

      // 2) Priority: high > normal > low
      const prioOrder = { high: 0, normal: 1, low: 2 };
      const pa = prioOrder[a.priority || "normal"];
      const pb = prioOrder[b.priority || "normal"];
      if (pa !== pb) return pa - pb;

      // 3) Newest lastEdited/date first
      const da = new Date(a.lastEdited || a.date).getTime();
      const db = new Date(b.lastEdited || b.date).getTime();
      return db - da;
    });
  }, [notes, search, activeTag]);

  const handleDelete = async (id) => {
    const updated = await deleteNote(id);
    setNotes(updated);
  };

  const handleTogglePin = async (id) => {
    const current = notes.find((n) => n.id === id);
    if (!current) return;
    const updated = await updateNote(id, {
      pinned: !current.pinned,
      lastEdited: new Date().toISOString(),
    });
    setNotes(updated);
  };

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        {/* Header */}
        <View style={styles.headerRow}>
          <View>
            <Text style={[styles.appTitle, { color: colors.text }]}>
              Notes App
            </Text>
            <Text style={{ color: colors.secondaryText, fontSize: 12 }}>
              Local CRUD • AsyncStorage
            </Text>
          </View>
          <View style={styles.themeRow}>
            <Text style={{ color: colors.secondaryText, marginRight: 8 }}>
              {isDark ? "Dark" : "Light"}
            </Text>
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              thumbColor="#ffffff"
              trackColor={{ false: "#9ca3af", true: "#4f46e5" }}
            />
          </View>
        </View>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <StatChip
            label="Notes"
            value={stats.total}
            colors={colors}
          />
          <StatChip
            label="Pinned"
            value={stats.pinned}
            colors={colors}
          />
          <StatChip
            label="High priority"
            value={stats.high}
            colors={colors}
          />
        </View>

        {/* Search */}
        <TextInput
          placeholder="Search notes..."
          placeholderTextColor={colors.placeholder}
          style={[
            styles.input,
            {
              backgroundColor: colors.inputBg,
              color: colors.text,
              borderColor: colors.border,
            },
          ]}
          value={search}
          onChangeText={setSearch}
        />

        {/* Tag filter bar */}
        {allTags.length > 0 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.tagsFilterRow}
          >
            <TagChip
              label="All"
              active={activeTag === null}
              onPress={() => setActiveTag(null)}
              colors={colors}
            />
            {allTags.map((tag) => (
              <TagChip
                key={tag}
                label={`#${tag}`}
                active={activeTag === tag}
                onPress={() => setActiveTag(tag)}
                colors={colors}
              />
            ))}
          </ScrollView>
        )}

        {/* New note button */}
        <TouchableOpacity
          style={[styles.addBtn, { backgroundColor: colors.accent }]}
          onPress={() => navigation.navigate("CreateNote")}
        >
          <Text style={styles.addBtnText}>+ New Note</Text>
        </TouchableOpacity>

        {/* List header */}
        <View style={styles.listHeaderRow}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            {sortedNotes.length} note
            {sortedNotes.length === 1 ? "" : "s"}
          </Text>
        </View>

        {/* Notes list */}
        <FlatList
          data={sortedNotes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <NoteItem
              note={item}
              colors={colors}
              onPress={() => navigation.navigate("EditNote", { note: item })}
              onDelete={() => handleDelete(item.id)}
              onTogglePin={() => handleTogglePin(item.id)}
            />
          )}
          contentContainerStyle={{ paddingBottom: 32 }}
          ListEmptyComponent={
            <Text
              style={{
                color: colors.secondaryText,
                textAlign: "center",
                marginTop: 16,
              }}
            >
              No notes yet. Tap “+ New Note” to create one.
            </Text>
          }
        />
      </View>
    </SafeAreaView>
  );
}

function TagChip({ label, active, onPress, colors }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.tagChip,
        {
          backgroundColor: active ? colors.accent : colors.inputBg,
          borderColor: active ? colors.accent : colors.border,
        },
      ]}
    >
      <Text
        style={{
          color: active ? "#ffffff" : colors.secondaryText,
          fontSize: 12,
          fontWeight: "500",
        }}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

function StatChip({ label, value, colors }) {
  return (
    <View
      style={[
        styles.statChip,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
        },
      ]}
    >
      <Text
        style={{ color: colors.secondaryText, fontSize: 11, marginBottom: 2 }}
      >
        {label}
      </Text>
      <Text style={{ color: colors.text, fontSize: 16, fontWeight: "700" }}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: { flex: 1, padding: 16 },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  appTitle: { fontSize: 24, fontWeight: "800" },
  themeRow: { flexDirection: "row", alignItems: "center" },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  statChip: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 10,
    marginRight: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10,
    fontSize: 14,
  },
  tagsFilterRow: { marginBottom: 10 },
  tagChip: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginRight: 8,
  },
  addBtn: {
    borderRadius: 999,
    paddingVertical: 12,
    alignItems: "center",
    marginBottom: 14,
  },
  addBtnText: { color: "#fff", fontWeight: "600", fontSize: 15 },
  listHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  sectionTitle: { fontSize: 16, fontWeight: "700" },
});
