// src/components/NoteItem.js
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function NoteItem({
  note,
  colors,
  onPress,
  onDelete,
  onTogglePin,
}) {
  const dateLabel = formatDate(note.lastEdited || note.date);
  const priority = note.priority || "normal";

  const priorityInfo = getPriorityInfo(priority);

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <TouchableOpacity style={{ flex: 1 }} onPress={onPress}>
        {/* Title row */}
        <View style={styles.headerRow}>
          <Text style={[styles.title, { color: colors.text }]}>
            {note.title}
          </Text>

          <View style={styles.headerBadges}>
            {/* Priority pill */}
            <View
              style={[
                styles.priorityPill,
                {
                  backgroundColor: priorityInfo.bg,
                },
              ]}
            >
              <Text
                style={[
                  styles.priorityText,
                  { color: priorityInfo.textColor },
                ]}
              >
                {priorityInfo.label}
              </Text>
            </View>

            {/* Pinned */}
            {note.pinned && (
              <Text style={[styles.pinnedLabel, { color: colors.accent }]}>
                PINNED
              </Text>
            )}
          </View>
        </View>

        {/* Date */}
        <Text style={[styles.date, { color: colors.secondaryText }]}>
          {dateLabel}
        </Text>

        {/* Content preview */}
        {note.content ? (
          <Text
            numberOfLines={3}
            style={[styles.content, { color: colors.secondaryText }]}
          >
            {note.content}
          </Text>
        ) : null}

        {/* Tags */}
        {note.tags && note.tags.length > 0 && (
          <View style={styles.tagsRow}>
            {note.tags.map((t) => (
              <View
                key={t}
                style={[styles.tag, { backgroundColor: colors.inputBg }]}
              >
                <Text
                  style={[styles.tagText, { color: colors.secondaryText }]}
                >
                  #{t}
                </Text>
              </View>
            ))}
          </View>
        )}
      </TouchableOpacity>

      {/* Actions */}
      <View style={styles.actionsCol}>
        <TouchableOpacity onPress={onTogglePin} style={styles.pinBtn}>
          <Text style={[styles.pinText, { color: colors.accent }]}>
            {note.pinned ? "Unpin" : "Pin"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onDelete}
          style={[styles.deleteBtn, { borderColor: colors.danger }]}
        >
          <Text style={[styles.deleteText, { color: colors.danger }]}>
            Delete
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function formatDate(iso) {
  try {
    const d = new Date(iso);
    return (
      d.toLocaleDateString() +
      " • " +
      d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    );
  } catch {
    return "";
  }
}

function getPriorityInfo(priority) {
  // Simple color scheme that looks good on dark/light
  switch (priority) {
    case "high":
      return {
        label: "HIGH",
        bg: "#fee2e2",
        textColor: "#b91c1c",
      };
    case "low":
      return {
        label: "LOW",
        bg: "#e5e7eb",
        textColor: "#4b5563",
      };
    default:
      return {
        label: "NORMAL",
        bg: "#dcfce7",
        textColor: "#166534",
      };
  }
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 12,
    marginBottom: 10,
    flexDirection: "row",
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 2,
  },
  title: { fontSize: 16, fontWeight: "700", flexShrink: 1, marginRight: 8 },
  headerBadges: {
    flexDirection: "row",
    alignItems: "center",
  },
  pinnedLabel: { fontSize: 10, fontWeight: "700", marginLeft: 8 },
  date: { fontSize: 11, marginBottom: 4 },
  content: { fontSize: 13, marginBottom: 6 },
  tagsRow: { flexDirection: "row", flexWrap: "wrap" },
  tag: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginRight: 4,
    marginTop: 4,
  },
  tagText: { fontSize: 11, fontWeight: "500" },
  actionsCol: {
    justifyContent: "center",
    alignItems: "flex-end",
    marginLeft: 8,
  },
  pinBtn: { marginBottom: 8 },
  pinText: { fontSize: 11, fontWeight: "600" },
  deleteBtn: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  deleteText: { fontSize: 11, fontWeight: "600" },
  priorityPill: {
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  priorityText: {
    fontSize: 10,
    fontWeight: "700",
  },
});
