import { useMemo, useState } from "react";
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme";

type Opportunity = {
  id: string;
  title: string;
  organization: string;
  category: string;
  location: string;
  dateTime: string;
  spotsLeft: string;
  image: string;
};

const CATEGORIES = ["All", "Disaster Relief", "Environment", "Food", "Elderly Care"];

const OPPORTUNITIES: Opportunity[] = [
  {
    id: "1",
    title: "Coastal Beach Cleanup Drive",
    organization: "OceanCare Foundation",
    category: "Environment",
    location: "Mount Lavinia Beach, Western Province",
    dateTime: "Saturday, Oct 28 • 8:00 AM - 11:30 AM",
    spotsLeft: "8 of 20 spots left",
    image:
      "https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "2",
    title: "Community Food Bank Packing",
    organization: "Colombo Care Collective",
    category: "Food",
    location: "Colombo 10, Western Province",
    dateTime: "Sunday, Oct 29 • 9:00 AM - 12:00 PM",
    spotsLeft: "12 of 30 spots left",
    image:
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "3",
    title: "Elder Home Weekend Visit",
    organization: "Kind Hearts Sri Lanka",
    category: "Elderly Care",
    location: "Nugegoda, Western Province",
    dateTime: "Saturday, Nov 4 • 10:00 AM - 12:30 PM",
    spotsLeft: "5 of 15 spots left",
    image:
      "https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?auto=format&fit=crop&w=900&q=80",
  },
];

const NAV_ITEMS = [
  { label: "Home", icon: "home" },
  { label: "Explore", icon: "compass-outline" },
  { label: "Post", icon: "add" },
  { label: "Activities", icon: "calendar-outline" },
  { label: "Profile", icon: "person-outline" },
] as const;

export default function HomeScreen() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [saved, setSaved] = useState<string[]>([]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return OPPORTUNITIES.filter((item) => {
      const matchesCategory = category === "All" || item.category === category;
      const matchesSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.organization.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [search, category]);

  const toggleSaved = (id: string) =>
    setSaved((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <View style={styles.headerText}>
            <Text style={styles.greeting}>Hello, Chamindu</Text>
            <Text style={styles.subtitle}>Ready to make an impact today?</Text>
          </View>
          <Pressable
            style={styles.bellButton}
            onPress={() => Alert.alert("Notifications", "You have no new notifications.")}
          >
            <Ionicons name="notifications-outline" size={24} color={colors.ink} />
            <View style={styles.notificationDot} />
          </Pressable>
        </View>

        <View style={styles.statsRow}>
          <View style={[styles.statCard, styles.mintCard]}>
            <View style={styles.statTopRow}>
              <View style={styles.statIconCircle}>
                <Ionicons name="time-outline" size={20} color={colors.tealDark} />
              </View>
              <Text style={[styles.statChip, styles.mintChip]}>+3.5h</Text>
            </View>
            <Text style={styles.statValue}>24.5 hrs</Text>
            <Text style={styles.statLabel}>Hours Logged</Text>
          </View>

          <View style={[styles.statCard, styles.peachCard]}>
            <View style={styles.statTopRow}>
              <View style={styles.statIconCircle}>
                <Ionicons name="calendar-outline" size={20} color={colors.orange} />
              </View>
              <Text style={[styles.statChip, styles.peachChip]}>Level 2</Text>
            </View>
            <Text style={styles.statValue}>6 drives</Text>
            <Text style={styles.statLabel}>Events Joined</Text>
          </View>
        </View>

        <View style={styles.searchBox}>
          <Ionicons name="search" size={21} color={colors.muted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
            placeholderTextColor="#9CA3AF"
            value={search}
            onChangeText={setSearch}
          />
          <Ionicons name="mic-outline" size={21} color={colors.muted} />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipRow}
        >
          {CATEGORIES.map((item) => (
            <Pressable
              key={item}
              style={[styles.chip, category === item && styles.chipActive]}
              onPress={() => setCategory(item)}
            >
              <Text style={[styles.chipText, category === item && styles.chipTextActive]}>
                {item}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recommended For You</Text>
          <Pressable onPress={() => Alert.alert("Opportunities", "Showing recommended opportunities near you.")}>
            <Text style={styles.seeAll}>See all (14)</Text>
          </Pressable>
        </View>

        {filtered.length === 0 ? (
          <Text style={styles.emptyText}>No opportunities match your search.</Text>
        ) : (
          filtered.map((item) => (
            <View key={item.id} style={styles.card}>
              <View>
                <Image source={{ uri: item.image }} style={styles.cardImage} />
                <View style={styles.categoryBadge}>
                  <Ionicons name="leaf-outline" size={14} color={colors.tealDark} />
                  <Text style={styles.categoryBadgeText}>{item.category}</Text>
                </View>
                <Pressable style={styles.bookmarkButton} onPress={() => toggleSaved(item.id)}>
                  <Ionicons
                    name={saved.includes(item.id) ? "bookmark" : "bookmark-outline"}
                    size={20}
                    color={colors.ink}
                  />
                </Pressable>
                <View style={styles.spotsBadge}>
                  <Ionicons name="people-outline" size={14} color="#FFFFFF" />
                  <Text style={styles.spotsText}>{item.spotsLeft}</Text>
                </View>
              </View>

              <View style={styles.cardBody}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <View style={styles.organizationRow}>
                  <Text style={styles.organization}>{item.organization}</Text>
                  <Ionicons name="checkmark-circle" size={16} color={colors.teal} />
                </View>
                <View style={styles.metaRow}>
                  <Ionicons name="location-outline" size={16} color={colors.muted} />
                  <Text style={styles.metaText}>{item.location}</Text>
                </View>
                <View style={styles.metaRow}>
                  <Ionicons name="calendar-outline" size={16} color={colors.muted} />
                  <Text style={styles.metaText}>{item.dateTime}</Text>
                </View>
                <Pressable
                  style={styles.joinButton}
                  onPress={() =>
                    Alert.alert("Joined", `You joined ${item.title}. See you there!`)
                  }
                >
                  <Text style={styles.joinButtonText}>Join Opportunity</Text>
                </Pressable>
              </View>
            </View>
          ))
        )}
      </ScrollView>

      <View style={styles.bottomNav}>
        {NAV_ITEMS.map((item) => {
          const active = item.label === "Home";
          return (
            <Pressable
              key={item.label}
              style={styles.navItem}
              onPress={() =>
                !active &&
                Alert.alert(item.label, "This section is a visual placeholder in the prototype.")
              }
            >
              <View style={[styles.navIconWrap, active && styles.navIconActive]}>
                <Ionicons
                  name={item.icon}
                  size={22}
                  color={active ? colors.tealDark : colors.muted}
                />
              </View>
              <Text style={[styles.navLabel, active && styles.navLabelActive]}>{item.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { paddingHorizontal: 24, paddingTop: 56, paddingBottom: 118 },
  headerRow: { flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between" },
  headerText: { flex: 1, paddingRight: 16 },
  greeting: { fontSize: 30, fontWeight: "800", color: colors.ink },
  subtitle: { fontSize: 15, color: colors.muted, marginTop: 6 },
  bellButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.input,
    alignItems: "center",
    justifyContent: "center",
  },
  notificationDot: {
    position: "absolute",
    top: 11,
    right: 12,
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: colors.orange,
  },
  statsRow: { flexDirection: "row", gap: 14, marginTop: 24 },
  statCard: { flex: 1, borderRadius: 24, padding: 16 },
  mintCard: { backgroundColor: colors.paleMint },
  peachCard: { backgroundColor: colors.palePeach },
  statTopRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  statIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  statChip: {
    overflow: "hidden",
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 4,
    fontSize: 12,
    fontWeight: "800",
  },
  mintChip: { backgroundColor: "#FFFFFF", color: colors.tealDark },
  peachChip: { backgroundColor: "#FFF7ED", color: colors.orange },
  statValue: { fontSize: 24, fontWeight: "800", color: colors.ink, marginTop: 16 },
  statLabel: { fontSize: 13, color: colors.muted, marginTop: 4 },
  searchBox: {
    height: 56,
    borderRadius: 999,
    backgroundColor: colors.input,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    gap: 10,
    marginTop: 22,
  },
  searchInput: { flex: 1, fontSize: 16, color: colors.ink },
  chipRow: { gap: 10, paddingVertical: 18, paddingRight: 24 },
  chip: {
    borderRadius: 999,
    backgroundColor: colors.input,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  chipActive: { backgroundColor: colors.tealDark },
  chipText: { fontSize: 14, fontWeight: "700", color: colors.ink },
  chipTextActive: { color: "#FFFFFF" },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  sectionTitle: { fontSize: 20, fontWeight: "800", color: colors.ink },
  seeAll: { fontSize: 14, fontWeight: "800", color: colors.tealDark },
  emptyText: { fontSize: 15, color: colors.muted, textAlign: "center", paddingVertical: 32 },
  card: {
    backgroundColor: colors.card,
    borderRadius: 24,
    overflow: "hidden",
    marginBottom: 20,
    shadowColor: "#000000",
    shadowOpacity: 0.08,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  cardImage: { width: "100%", height: 190, backgroundColor: colors.tealLight },
  categoryBadge: {
    position: "absolute",
    top: 14,
    left: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#FFFFFF",
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 6,
  },
  categoryBadgeText: { fontSize: 12, fontWeight: "800", color: colors.ink },
  bookmarkButton: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  spotsBadge: {
    position: "absolute",
    left: 14,
    bottom: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(17,24,39,0.72)",
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 6,
  },
  spotsText: { fontSize: 12, fontWeight: "700", color: "#FFFFFF" },
  cardBody: { padding: 18 },
  cardTitle: { fontSize: 19, fontWeight: "800", color: colors.ink },
  organizationRow: { flexDirection: "row", alignItems: "center", gap: 5, marginTop: 7 },
  organization: { fontSize: 14, fontWeight: "700", color: colors.tealDark },
  metaRow: { flexDirection: "row", alignItems: "center", gap: 7, marginTop: 9 },
  metaText: { flex: 1, fontSize: 13, color: colors.muted },
  joinButton: {
    height: 48,
    borderRadius: 999,
    backgroundColor: colors.tealDark,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 16,
  },
  joinButtonText: { color: "#FFFFFF", fontSize: 15, fontWeight: "800" },
  bottomNav: {
    position: "absolute",
    left: 20,
    right: 20,
    bottom: 20,
    height: 72,
    borderRadius: 999,
    backgroundColor: colors.paleMint,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    shadowColor: "#000000",
    shadowOpacity: 0.08,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  navItem: { flex: 1, alignItems: "center", justifyContent: "center" },
  navIconWrap: {
    width: 42,
    height: 32,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
  },
  navIconActive: { backgroundColor: "#CDEDE2" },
  navLabel: { fontSize: 10, color: colors.muted, marginTop: 2 },
  navLabelActive: { color: colors.tealDark, fontWeight: "800" },
});