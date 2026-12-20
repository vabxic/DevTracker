import {
    AppHeader,
    Card,
    GradientSurface,
    Label,
    Metric,
    Muted,
    Pill,
    Screen,
    SectionTitle,
} from "@/components/ui";
import { Palette } from "@/constants/theme";
import {
    ArrowUpRight,
    Award,
    Check,
    ChevronRight,
    CircleHelp,
    Code2,
    Flame,
    Target,
    Trophy,
} from "lucide-react-native";
import { useState } from "react";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";

const problems = [
  {
    title: "Valid Parentheses",
    topic: "Stack · 20 min",
    difficulty: "Easy",
    color: Palette.success,
    done: true,
  },
  {
    title: "Longest Substring Without Repeating Characters",
    topic: "Sliding Window · 34 min",
    difficulty: "Medium",
    color: Palette.warning,
    done: true,
  },
  {
    title: "Merge k Sorted Lists",
    topic: "Heap · 42 min",
    difficulty: "Hard",
    color: "#FB7185",
    done: false,
  },
];

export default function LeetCodeScreen() {
  const [filter, setFilter] = useState<"All" | "Easy" | "Medium" | "Hard">(
    "All",
  );
  const [challengeDone, setChallengeDone] = useState(false);
  const visibleProblems =
    filter === "All"
      ? problems
      : problems.filter((problem) => problem.difficulty === filter);
  return (
    <Screen>
      <AppHeader eyebrow="SOLVE A LITTLE, EVERY DAY" title="LeetCode" />
      <Card style={styles.account}>
        <View style={styles.accountLogo}>
          <Text style={styles.lcMark}>LC</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Label style={styles.accountName}>jordanbuilds</Label>
          <Muted>Connected by username</Muted>
        </View>
        <Pill color={Palette.success}>SYNCED</Pill>
        <Muted style={styles.sync}>Updated 2h ago</Muted>
      </Card>

      <Card style={styles.totalCard}>
        <View style={styles.totalLeft}>
          <Muted>PROBLEMS SOLVED</Muted>
          <Text style={styles.totalValue}>
            146<Text style={styles.totalOf}> / 3,200+</Text>
          </Text>
          <View style={styles.totalTrend}>
            <ArrowUpRight size={13} color={Palette.success} />
            <Text style={styles.trendText}>8 solved this week</Text>
          </View>
        </View>
        <View style={styles.totalRing}>
          <Text style={styles.ringValue}>5%</Text>
          <Muted style={styles.ringLabel}>complete</Muted>
        </View>
      </Card>

      <View style={styles.statsRow}>
        <Metric
          label="Easy"
          value="68"
          caption="Solved"
          color={Palette.success}
        />
        <Metric
          label="Medium"
          value="64"
          caption="Solved"
          color={Palette.warning}
        />
        <Metric label="Hard" value="14" caption="Solved" color="#FB7185" />
      </View>

      <View style={styles.section}>
        <SectionTitle
          title="Today's challenge"
          action="Open LeetCode"
          onAction={() => Linking.openURL("https://leetcode.com/problemset/")}
        />
        <Card style={styles.challenge}>
          <View style={styles.challengeHeader}>
            <View style={styles.challengeIcon}>
              <Target size={17} color={Palette.accent} />
            </View>
            <Pill color={Palette.warning}>MEDIUM</Pill>
            <Muted style={{ marginLeft: "auto" }}>Daily · #142</Muted>
          </View>
          <Text style={styles.challengeTitle}>Linked List Cycle II</Text>
          <Muted style={{ marginTop: 4 }}>
            Find the node where the cycle begins.
          </Muted>
          <View style={styles.challengeBottom}>
            <View style={styles.timeRow}>
              <Flame size={14} color="#FDBA74" />
              <Muted>About 25 minutes</Muted>
            </View>
            <Pressable
              onPress={() => setChallengeDone(!challengeDone)}
              style={[
                styles.completeButton,
                challengeDone && styles.doneButton,
              ]}
            >
              {!challengeDone ? <GradientSurface /> : null}
              <Text
                style={[
                  styles.completeText,
                  challengeDone && { color: Palette.success },
                ]}
              >
                {challengeDone ? "Completed" : "Mark complete"}
              </Text>
              {challengeDone ? (
                <Check size={14} color={Palette.success} />
              ) : (
                <ChevronRight size={14} color="#fff" />
              )}
            </Pressable>
          </View>
        </Card>
      </View>

      <View style={styles.section}>
        <SectionTitle title="Recent practice" action="View history" />
        <View style={styles.filterRow}>
          {(["All", "Easy", "Medium", "Hard"] as const).map((item) => (
            <Pressable
              key={item}
              onPress={() => setFilter(item)}
              style={[
                styles.filterChip,
                filter === item && styles.filterChipActive,
              ]}
            >
              {filter === item ? <GradientSurface /> : null}
              <Text
                style={[
                  styles.filterText,
                  filter === item && styles.filterTextActive,
                ]}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </View>
        <Card style={styles.problemList}>
          {visibleProblems.map((problem, index) => (
            <View
              key={problem.title}
              style={[
                styles.problemRow,
                index === visibleProblems.length - 1 && {
                  borderBottomWidth: 0,
                },
              ]}
            >
              <View
                style={[
                  styles.solvedIcon,
                  {
                    backgroundColor: problem.done
                      ? Palette.greenWash
                      : Palette.elevated,
                  },
                ]}
              >
                {problem.done ? (
                  <Check size={13} color={Palette.success} />
                ) : (
                  <Code2 size={13} color={Palette.muted} />
                )}
              </View>
              <View style={{ flex: 1 }}>
                <Label numberOfLines={1} style={styles.problemTitle}>
                  {problem.title}
                </Label>
                <Muted style={styles.problemTopic}>{problem.topic}</Muted>
              </View>
              <Pill color={problem.color}>
                {problem.difficulty.toUpperCase()}
              </Pill>
            </View>
          ))}
        </Card>
      </View>

      <View style={styles.section}>
        <SectionTitle title="Contest performance" />
        <Card style={styles.contest}>
          <View style={styles.contestTop}>
            <View style={styles.ratingBadge}>
              <Trophy size={18} color="#FBBF24" />
            </View>
            <View style={{ flex: 1 }}>
              <Muted>CONTEST RATING</Muted>
              <Text style={styles.rating}>
                1,684 <Text style={styles.ratingDelta}>+42</Text>
              </Text>
            </View>
            <View style={styles.contestRank}>
              <Text style={styles.rankPercent}>Top 18%</Text>
              <Muted>global</Muted>
            </View>
          </View>
          <View style={styles.ratingChart}>
            {[38, 42, 40, 54, 51, 60, 58, 68, 64, 78, 74, 88, 82, 95].map(
              (height, index) => (
                <View
                  key={index}
                  style={[
                    styles.ratingBar,
                    {
                      height: `${height}%`,
                      backgroundColor: index === 13 ? "#FBBF24" : "#735F32",
                    },
                  ]}
                />
              ),
            )}
          </View>
          <View style={styles.contestBottom}>
            <Award size={14} color="#FBBF24" />
            <Muted>Best rank: 2,804 · Weekly Contest 397</Muted>
          </View>
        </Card>
      </View>

      <Card style={styles.notice}>
        <CircleHelp size={15} color={Palette.blue} />
        <Text style={styles.noticeText}>
          Stats are based on publicly available profile data. Some contest or
          acceptance metrics may be unavailable. Manual import is supported.
        </Text>
      </Card>
      <Text style={styles.sampleNote}>
        SAMPLE PREVIEW DATA · Username-only integration preview
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  account: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    flexWrap: "wrap",
  },
  accountLogo: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: "#302617",
    alignItems: "center",
    justifyContent: "center",
  },
  lcMark: { color: "#FBBF24", fontSize: 13, fontWeight: "900" },
  accountName: { fontSize: 13, marginBottom: 2 },
  sync: { width: "100%", marginLeft: 52, marginTop: -7, fontSize: 10 },
  totalCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 18,
  },
  totalLeft: { gap: 5 },
  totalValue: {
    color: Palette.text,
    fontSize: 34,
    fontWeight: "800",
    letterSpacing: -1,
  },
  totalOf: { color: Palette.subtle, fontSize: 15, fontWeight: "500" },
  totalTrend: { flexDirection: "row", alignItems: "center", gap: 3 },
  trendText: { color: Palette.success, fontSize: 10, fontWeight: "600" },
  totalRing: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 5,
    borderColor: Palette.border,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Palette.surface,
  },
  ringValue: { color: Palette.accent, fontSize: 17, fontWeight: "800" },
  ringLabel: { fontSize: 8 },
  statsRow: { flexDirection: "row", gap: 9 },
  section: { gap: 13 },
  challenge: { gap: 12, padding: 15 },
  challengeHeader: { flexDirection: "row", alignItems: "center", gap: 9 },
  challengeIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Palette.blueWash,
  },
  challengeTitle: {
    color: Palette.text,
    fontSize: 19,
    fontWeight: "700",
    letterSpacing: -0.3,
  },
  challengeBottom: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderColor: Palette.border,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  timeRow: { flexDirection: "row", gap: 6, alignItems: "center" },
  completeButton: {
    backgroundColor: "transparent",
    paddingVertical: 9,
    paddingHorizontal: 11,
    borderRadius: 10,
    flexDirection: "row",
    gap: 6,
    alignItems: "center",
    overflow: "hidden",
  },
  doneButton: {
    backgroundColor: Palette.greenWash,
    borderWidth: 1,
    borderColor: "#285D3C",
  },
  completeText: { color: "#fff", fontSize: 10, fontWeight: "700" },
  filterRow: { flexDirection: "row", gap: 7 },
  filterChip: {
    borderWidth: 1,
    borderColor: Palette.border,
    backgroundColor: Palette.surface,
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 10,
    overflow: "hidden",
  },
  filterChipActive: {
    backgroundColor: "transparent",
    borderColor: "#54B9D7",
  },
  filterText: { color: Palette.muted, fontSize: 10 },
  filterTextActive: { color: Palette.text, fontWeight: "700" },
  problemList: { paddingVertical: 2, paddingHorizontal: 13 },
  problemRow: {
    minHeight: 62,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: Palette.border,
  },
  solvedIcon: {
    width: 28,
    height: 28,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  problemTitle: { fontSize: 11 },
  problemTopic: { fontSize: 9, marginTop: 3 },
  contest: { gap: 14 },
  contestTop: { flexDirection: "row", gap: 10, alignItems: "center" },
  ratingBadge: {
    width: 40,
    height: 40,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Palette.orangeWash,
  },
  rating: {
    color: Palette.text,
    fontSize: 22,
    fontWeight: "800",
    marginTop: 1,
  },
  ratingDelta: { color: Palette.success, fontSize: 11, fontWeight: "700" },
  contestRank: { alignItems: "flex-end" },
  rankPercent: { color: "#FBBF24", fontSize: 11, fontWeight: "700" },
  ratingChart: {
    height: 64,
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 4,
    paddingHorizontal: 2,
  },
  ratingBar: { flex: 1, borderTopLeftRadius: 3, borderTopRightRadius: 3 },
  contestBottom: {
    borderTopWidth: 1,
    borderColor: Palette.border,
    paddingTop: 11,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  notice: {
    backgroundColor: Palette.blueWash,
    borderColor: "#293B59",
    flexDirection: "row",
    gap: 9,
    alignItems: "flex-start",
    padding: 13,
  },
  noticeText: { color: "#A8B9D2", fontSize: 10, lineHeight: 16, flex: 1 },
  sampleNote: {
    color: Palette.subtle,
    fontSize: 9,
    textAlign: "center",
    letterSpacing: 0.6,
  },
});
