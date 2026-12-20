import {
    AppHeader,
    Avatar,
    Card,
    GradientSurface,
    Label,
    Muted,
    Pill,
    Screen,
    SectionTitle,
} from "@/components/ui";
import { Palette } from "@/constants/theme";
import { Check, Flame, Search, UserPlus, Users, X } from "lucide-react-native";
import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

type Friend = {
  name: string;
  handle: string;
  initials: string;
  color: string;
  streak: number;
  score: string;
  solved: number;
  status: "friend" | "suggested" | "incoming";
};
const initialPeople: Friend[] = [
  {
    name: "Maya Chen",
    handle: "@mayacodes",
    initials: "MC",
    color: "#F472B6",
    streak: 18,
    score: "1,240",
    solved: 186,
    status: "friend",
  },
  {
    name: "Alex Rivera",
    handle: "@alexr_dev",
    initials: "AR",
    color: "#38BDF8",
    streak: 7,
    score: "960",
    solved: 142,
    status: "friend",
  },
  {
    name: "Nina Park",
    handle: "@ninabytes",
    initials: "NP",
    color: "#34D399",
    streak: 9,
    score: "720",
    solved: 98,
    status: "friend",
  },
  {
    name: "Sam Patel",
    handle: "@sampcodes",
    initials: "SP",
    color: "#FBBF24",
    streak: 5,
    score: "840",
    solved: 121,
    status: "suggested",
  },
  {
    name: "Taylor Kim",
    handle: "@taylorkim",
    initials: "TK",
    color: "#A78BFA",
    streak: 11,
    score: "1,020",
    solved: 164,
    status: "incoming",
  },
];

export default function FriendsScreen() {
  const [people, setPeople] = useState(initialPeople);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"All" | "Friends" | "Requests">("All");
  const visible = useMemo(
    () =>
      people.filter((person) => {
        const matchesText = `${person.name} ${person.handle}`
          .toLowerCase()
          .includes(query.toLowerCase());
        const matchesFilter =
          filter === "All" ||
          (filter === "Friends"
            ? person.status === "friend"
            : person.status === "incoming");
        return matchesText && matchesFilter;
      }),
    [filter, people, query],
  );
  const changeStatus = (handle: string, status: Friend["status"]) =>
    setPeople((current) =>
      current.map((person) =>
        person.handle === handle ? { ...person, status } : person,
      ),
    );
  const acceptRequest = (handle: string) => changeStatus(handle, "friend");
  return (
    <Screen>
      <AppHeader eyebrow="BETTER TOGETHER" title="Friends" />
      <Card style={styles.summary}>
        <View style={styles.summaryIcon}>
          <Users size={18} color={Palette.accent} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.summaryNumber}>
            12 <Muted>developers in your circle</Muted>
          </Text>
          <Muted style={{ marginTop: 3 }}>
            Keep each other moving forward.
          </Muted>
        </View>
        <Pill color={Palette.warning}>2 REQUESTS</Pill>
      </Card>

      <View style={styles.searchBox}>
        <Search size={16} color={Palette.subtle} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search by DevTrack username"
          placeholderTextColor={Palette.subtle}
          style={styles.searchInput}
          autoCapitalize="none"
          returnKeyType="search"
        />
      </View>
      <View style={styles.filters}>
        {(["All", "Friends", "Requests"] as const).map((item) => (
          <Pressable
            key={item}
            onPress={() => setFilter(item)}
            style={[
              styles.filterChip,
              filter === item && styles.filterSelected,
            ]}
          >
            {filter === item ? <GradientSurface /> : null}
            <Text
              style={[
                styles.filterText,
                filter === item && styles.filterTextSelected,
              ]}
            >
              {item}
              {item === "Requests" ? "  2" : ""}
            </Text>
          </Pressable>
        ))}
      </View>

      {filter !== "Friends" && !query ? (
        <View style={styles.section}>
          <SectionTitle title="Friend requests" action="See all" />
          <Card style={styles.requestCard}>
            {people
              .filter((person) => person.status === "incoming")
              .map((person) => (
                <View key={person.handle} style={styles.requestRow}>
                  <Avatar
                    initials={person.initials}
                    color={person.color}
                    size={40}
                  />
                  <View style={{ flex: 1 }}>
                    <Label style={styles.personName}>{person.name}</Label>
                    <Muted>{person.handle} · 3 mutual friends</Muted>
                  </View>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Accept ${person.name}`}
                    onPress={() => acceptRequest(person.handle)}
                    style={styles.acceptButton}
                  >
                    <Check size={16} color={Palette.success} />
                  </Pressable>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Decline ${person.name}`}
                    onPress={() => changeStatus(person.handle, "suggested")}
                    style={styles.declineButton}
                  >
                    <X size={15} color={Palette.muted} />
                  </Pressable>
                </View>
              ))}
            {!people.some((person) => person.status === "incoming") ? (
              <Muted style={{ paddingVertical: 6 }}>
                You’re all caught up on friend requests.
              </Muted>
            ) : null}
          </Card>
        </View>
      ) : null}

      <View style={styles.section}>
        <SectionTitle
          title={filter === "Requests" ? "People you may know" : "Your circle"}
          action="Sort · Active"
        />
        <View style={{ gap: 9 }}>
          {visible
            .filter((person) =>
              filter === "Requests"
                ? person.status === "suggested"
                : person.status !== "incoming",
            )
            .map((person) => (
              <Card key={person.handle} style={styles.personCard}>
                <View style={styles.personTop}>
                  <Avatar
                    initials={person.initials}
                    color={person.color}
                    size={42}
                  />
                  <View style={{ flex: 1 }}>
                    <View style={styles.nameRow}>
                      <Label style={styles.personName}>{person.name}</Label>
                      {person.status === "friend" ? (
                        <Pill color={Palette.success}>FRIENDS</Pill>
                      ) : null}
                    </View>
                    <Muted>{person.handle}</Muted>
                  </View>
                  {person.status === "friend" ? (
                    <Pressable
                      onPress={() => changeStatus(person.handle, "suggested")}
                      style={styles.removeButton}
                    >
                      <Text style={styles.removeText}>···</Text>
                    </Pressable>
                  ) : (
                    <Pressable
                      onPress={() => changeStatus(person.handle, "friend")}
                      style={styles.addButton}
                    >
                      <GradientSurface />
                      <UserPlus size={14} color={Palette.text} />
                      <Text style={styles.addText}>Add</Text>
                    </Pressable>
                  )}
                </View>
                <View style={styles.personStats}>
                  <View style={styles.personStat}>
                    <Flame size={13} color="#FDBA74" />
                    <Text style={styles.statValue}>
                      {person.streak} day streak
                    </Text>
                  </View>
                  <View style={styles.personStat}>
                    <Text style={styles.statValue}>{person.solved} solved</Text>
                  </View>
                  <View style={styles.personStat}>
                    <Text style={styles.statValue}>{person.score} XP</Text>
                  </View>
                </View>
              </Card>
            ))}
        </View>
        {visible.length === 0 ? (
          <Card style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Search size={20} color={Palette.muted} />
            </View>
            <Label>No developers found</Label>
            <Muted style={{ textAlign: "center" }}>
              Try another username or invite a friend to join DevTrack.
            </Muted>
          </Card>
        ) : null}
      </View>

      <Card style={styles.privacy}>
        <Users size={15} color={Palette.blue} />
        <Text style={styles.privacyText}>
          Your activity visibility is in your control. Friends only see stats
          you choose to share.
        </Text>
      </Card>
      <Text style={styles.sampleNote}>
        SAMPLE PREVIEW DATA · Social actions are local demo interactions
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  summary: { flexDirection: "row", alignItems: "center", gap: 10, padding: 14 },
  summaryIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: Palette.blueWash,
    alignItems: "center",
    justifyContent: "center",
  },
  summaryNumber: { color: Palette.text, fontSize: 14, fontWeight: "700" },
  searchBox: {
    minHeight: 46,
    borderWidth: 1,
    borderColor: Palette.border,
    backgroundColor: Palette.surface,
    borderRadius: 13,
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    paddingHorizontal: 13,
  },
  searchInput: {
    flex: 1,
    color: Palette.text,
    fontSize: 12,
    paddingVertical: 0,
  },
  filters: { flexDirection: "row", gap: 7 },
  filterChip: {
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: Palette.surface,
    borderWidth: 1,
    borderColor: Palette.border,
    overflow: "hidden",
  },
  filterSelected: {
    backgroundColor: "transparent",
    borderColor: "#54B9D7",
  },
  filterText: { color: Palette.muted, fontSize: 10, fontWeight: "600" },
  filterTextSelected: { color: Palette.text, fontWeight: "700" },
  section: { gap: 13 },
  requestCard: { paddingHorizontal: 13, paddingVertical: 3 },
  requestRow: {
    minHeight: 60,
    borderBottomWidth: 1,
    borderBottomColor: Palette.border,
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },
  personName: { fontSize: 12, marginBottom: 3 },
  acceptButton: {
    width: 31,
    height: 31,
    borderRadius: 10,
    backgroundColor: Palette.greenWash,
    alignItems: "center",
    justifyContent: "center",
  },
  declineButton: {
    width: 31,
    height: 31,
    borderRadius: 10,
    backgroundColor: Palette.elevated,
    alignItems: "center",
    justifyContent: "center",
  },
  personCard: { padding: 14, gap: 12 },
  personTop: { flexDirection: "row", alignItems: "center", gap: 10 },
  nameRow: { flexDirection: "row", alignItems: "center", gap: 7 },
  removeButton: { paddingHorizontal: 7, height: 30, justifyContent: "center" },
  removeText: {
    color: Palette.muted,
    fontSize: 19,
    lineHeight: 19,
    fontWeight: "800",
  },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "transparent",
    borderRadius: 9,
    paddingHorizontal: 10,
    paddingVertical: 8,
    overflow: "hidden",
  },
  addText: { color: Palette.text, fontSize: 10, fontWeight: "700" },
  personStats: {
    borderTopWidth: 1,
    borderColor: Palette.border,
    paddingTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 7,
  },
  personStat: { flexDirection: "row", alignItems: "center", gap: 5 },
  statValue: { color: Palette.muted, fontSize: 9 },
  empty: { alignItems: "center", gap: 8, paddingVertical: 25 },
  emptyIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Palette.elevated,
  },
  privacy: {
    backgroundColor: Palette.blueWash,
    borderColor: "#293B59",
    flexDirection: "row",
    gap: 9,
    alignItems: "flex-start",
    padding: 13,
  },
  privacyText: { color: "#A8B9D2", fontSize: 10, lineHeight: 16, flex: 1 },
  sampleNote: {
    color: Palette.subtle,
    fontSize: 9,
    textAlign: "center",
    letterSpacing: 0.6,
  },
});
