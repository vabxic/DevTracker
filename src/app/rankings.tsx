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
import { ArrowDown, ArrowUp, Crown, Trophy } from "lucide-react-native";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

const rows = [
  {
    name: "Maya Chen",
    handle: "@mayacodes",
    score: "1,240",
    change: "+2",
    initials: "MC",
    color: "#F472B6",
    streak: 18,
  },
  {
    name: "Jordan Dev",
    handle: "@jordanbuilds",
    score: "1,180",
    change: "+1",
    initials: "JD",
    color: Palette.accent,
    streak: 12,
  },
  {
    name: "Alex Rivera",
    handle: "@alexr_dev",
    score: "960",
    change: "−1",
    initials: "AR",
    color: "#38BDF8",
    streak: 7,
  },
  {
    name: "Sam Patel",
    handle: "@sampcodes",
    score: "840",
    change: "+3",
    initials: "SP",
    color: "#FBBF24",
    streak: 5,
  },
  {
    name: "Nina Park",
    handle: "@ninabytes",
    score: "720",
    change: "−2",
    initials: "NP",
    color: "#34D399",
    streak: 9,
  },
];
const periods = ["Daily", "Weekly", "Monthly", "All-time"] as const;

export default function RankingsScreen() {
  const [period, setPeriod] = useState<(typeof periods)[number]>("Weekly");
  const [scope, setScope] = useState<"Friends" | "Everyone">("Friends");
  const people = scope === "Friends" ? rows : [...rows].reverse();
  return (
    <Screen>
      <AppHeader eyebrow="A LITTLE FRIENDLY COMPETITION" title="Rankings" />
      <View style={styles.scopeRow}>
        {(["Friends", "Everyone"] as const).map((item) => (
          <Pressable
            key={item}
            onPress={() => setScope(item)}
            style={[styles.scopeButton, scope === item && styles.scopeActive]}
          >
            {scope === item ? <GradientSurface /> : null}
            <Text
              style={[
                styles.scopeText,
                scope === item && styles.scopeTextActive,
              ]}
            >
              {item === "Friends" ? "● " : ""}
              {item}
            </Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.periodRow}>
        {periods.map((item) => (
          <Pressable
            key={item}
            onPress={() => setPeriod(item)}
            style={[
              styles.periodChip,
              period === item && styles.periodSelected,
            ]}
          >
            {period === item ? <GradientSurface /> : null}
            <Text
              style={[
                styles.periodText,
                period === item && styles.periodTextSelected,
              ]}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      <Card style={styles.yourRank}>
        <GradientSurface kind="hero" />
        <View style={styles.youAvatar}>
          <Avatar initials="JD" color={Palette.accent} size={42} />
        </View>
        <View style={{ flex: 1 }}>
          <Muted>YOUR {period.toUpperCase()} RANK</Muted>
          <Text style={styles.rankNumber}>
            #2 <Text style={styles.rankChange}>↑ 1 place</Text>
          </Text>
        </View>
        <View style={styles.youScore}>
          <Text style={styles.youScoreNum}>1,180</Text>
          <Muted>XP this week</Muted>
        </View>
      </Card>

      <View style={styles.section}>
        <SectionTitle title="Top performers" action={`${period} XP`} />
        <View style={styles.podium}>
          {rows.slice(0, 3).map((person, i) => {
            const rank = i === 0 ? 2 : i === 1 ? 1 : 3;
            const heights = [98, 124, 80];
            return (
              <View
                key={person.name}
                style={[styles.podiumPerson, { marginTop: i === 1 ? 0 : 26 }]}
              >
                <View style={styles.crown}>
                  {i === 1 ? (
                    <Crown size={17} color="#FBBF24" fill="#FBBF24" />
                  ) : (
                    <View style={{ height: 17 }} />
                  )}
                </View>
                <View
                  style={[styles.podiumAvatar, i === 1 && styles.firstAvatar]}
                >
                  <Avatar
                    initials={person.initials}
                    color={person.color}
                    size={48}
                  />
                </View>
                <Text style={styles.podiumName}>
                  {person.name.split(" ")[0]}
                </Text>
                <Text style={styles.podiumScore}>{person.score}</Text>
                <View
                  style={[
                    styles.podiumBlock,
                    {
                      height: heights[i],
                      backgroundColor:
                        rank === 1
                          ? "#3B4659"
                          : rank === 2
                            ? "#344255"
                            : "#303B4C",
                      borderColor: rank === 1 ? "#806A32" : Palette.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.podiumRank,
                      rank === 1 && { color: "#FBBF24" },
                    ]}
                  >
                    {rank}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
      </View>

      <View style={styles.section}>
        <SectionTitle title="Leaderboard" action="Weekly consistency" />
        <Card style={styles.listCard}>
          {people.map((person, index) => (
            <View
              key={person.name}
              style={[
                styles.rankRow,
                index === people.length - 1 && { borderBottomWidth: 0 },
              ]}
            >
              <Text
                style={[
                  styles.place,
                  index < 3 && {
                    color: index === 0 ? "#FBBF24" : Palette.text,
                  },
                ]}
              >
                {String(index + 1).padStart(2, "0")}
              </Text>
              <Avatar
                initials={person.initials}
                color={person.color}
                size={38}
              />
              <View style={{ flex: 1 }}>
                <View style={styles.nameLine}>
                  <Label style={styles.personName}>{person.name}</Label>
                  {person.name.startsWith("Jordan") ? (
                    <Pill color={Palette.accent}>YOU</Pill>
                  ) : null}
                </View>
                <Muted style={styles.personHandle}>{person.handle}</Muted>
              </View>
              <View style={styles.rowStats}>
                <View style={styles.rowScore}>
                  <Text style={styles.rowScoreValue}>{person.score}</Text>
                  <Muted>XP</Muted>
                </View>
                <View style={styles.change}>
                  <Text
                    style={[
                      styles.changeText,
                      person.change.startsWith("−") && { color: "#FB7185" },
                    ]}
                  >
                    {person.change.startsWith("−") ? (
                      <ArrowDown size={11} color="#FB7185" />
                    ) : (
                      <ArrowUp size={11} color={Palette.success} />
                    )}
                    {person.change.replace(/[+−]/, "")}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </Card>
      </View>

      <Card style={styles.ratingCard}>
        <View style={styles.ratingIcon}>
          <Trophy size={17} color={Palette.blue} />
        </View>
        <View style={{ flex: 1 }}>
          <Label>Contest ratings</Label>
          <Muted style={{ marginTop: 3 }}>
            Competitive rating is ranked separately from XP.
          </Muted>
        </View>
        <Text style={styles.ratingArrow}>›</Text>
      </Card>
      <Text style={styles.sampleNote}>
        SAMPLE PREVIEW DATA · Rankings are illustrative
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scopeRow: { flexDirection: "row", gap: 8 },
  scopeButton: {
    backgroundColor: Palette.surface,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: Palette.border,
    paddingVertical: 9,
    paddingHorizontal: 13,
    overflow: "hidden",
  },
  scopeActive: { backgroundColor: "transparent", borderColor: "#54B9D7" },
  scopeText: {
    flexDirection: "row",
    alignItems: "center",
    color: Palette.muted,
    fontSize: 11,
    fontWeight: "600",
  },
  scopeTextActive: { color: Palette.text },
  periodRow: { flexDirection: "row", justifyContent: "space-between", gap: 6 },
  periodChip: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 8,
    borderRadius: 9,
    backgroundColor: Palette.surface,
    overflow: "hidden",
  },
  periodSelected: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#54B9D7",
  },
  periodText: { color: Palette.muted, fontSize: 10 },
  periodTextSelected: { color: Palette.text, fontWeight: "700" },
  yourRank: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    backgroundColor: "#29364A",
    borderColor: "#53647A",
  },
  youAvatar: {
    padding: 2,
    borderWidth: 1,
    borderRadius: 23,
    borderColor: Palette.accent,
  },
  rankNumber: {
    color: Palette.text,
    fontSize: 21,
    fontWeight: "800",
    marginTop: 2,
  },
  rankChange: { color: Palette.success, fontSize: 10, fontWeight: "600" },
  youScore: { alignItems: "flex-end" },
  youScoreNum: { color: Palette.text, fontSize: 16, fontWeight: "800" },
  section: { gap: 14 },
  podium: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "flex-end",
    gap: 8,
    paddingTop: 4,
  },
  podiumPerson: { flex: 1, alignItems: "center", maxWidth: 105 },
  crown: { height: 20, justifyContent: "center" },
  podiumAvatar: {
    borderWidth: 2,
    borderColor: "#43465B",
    borderRadius: 28,
    padding: 2,
  },
  firstAvatar: { borderColor: "#B48B38" },
  podiumName: {
    color: Palette.text,
    fontSize: 11,
    fontWeight: "700",
    marginTop: 7,
  },
  podiumScore: { color: Palette.muted, fontSize: 10, marginTop: 2 },
  podiumBlock: {
    width: "100%",
    marginTop: 9,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderWidth: 1,
    borderBottomWidth: 0,
    alignItems: "center",
    paddingTop: 13,
  },
  podiumRank: { color: "#D3D7E3", fontSize: 22, fontWeight: "800" },
  listCard: { paddingHorizontal: 13, paddingVertical: 2 },
  rankRow: {
    minHeight: 65,
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    borderBottomWidth: 1,
    borderBottomColor: Palette.border,
  },
  place: { color: Palette.subtle, fontSize: 10, width: 18, fontWeight: "800" },
  nameLine: { flexDirection: "row", alignItems: "center", gap: 6 },
  personName: { fontSize: 11 },
  personHandle: { fontSize: 9, marginTop: 2 },
  rowStats: { flexDirection: "row", alignItems: "center", gap: 9 },
  rowScore: { alignItems: "flex-end", flexDirection: "row", gap: 4 },
  rowScoreValue: { color: Palette.text, fontSize: 12, fontWeight: "700" },
  change: { width: 28, alignItems: "flex-end" },
  changeText: {
    color: Palette.success,
    fontSize: 10,
    fontWeight: "700",
    flexDirection: "row",
    alignItems: "center",
  },
  ratingCard: { flexDirection: "row", alignItems: "center", gap: 11 },
  ratingIcon: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: Palette.blueWash,
    alignItems: "center",
    justifyContent: "center",
  },
  ratingArrow: { color: Palette.subtle, fontSize: 24 },
  sampleNote: {
    color: Palette.subtle,
    fontSize: 9,
    textAlign: "center",
    letterSpacing: 0.6,
  },
});
