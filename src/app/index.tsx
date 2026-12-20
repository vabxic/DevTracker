import { router, type Href } from "expo-router";
import {
    ArrowDownRight,
    ArrowUpRight,
    Check,
    ChevronRight,
    Code2,
    Flame,
    GitCommitHorizontal,
    GitBranch as Github,
    Target,
    Zap,
} from "lucide-react-native";
import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import {
    AppHeader,
    Avatar,
    Card,
    GradientSurface,
    Label,
    Metric,
    Muted,
    Pill,
    Screen,
    SectionTitle,
    WelcomeCard,
} from "@/components/ui";
import { Palette } from "@/constants/theme";

const heatColors = ["#1B2230", "#243A45", "#24627A", "#2394B8", "#38C6E8"];
const days = ["M", "T", "W", "T", "F", "S", "S"];
const cells = Array.from({ length: 13 * 7 }, (_, index) => {
  const seed = (index * 17 + Math.floor(index / 7) * 11 + 5) % 17;
  return seed < 4 ? 0 : seed < 8 ? 1 : seed < 12 ? 2 : seed < 15 ? 3 : 4;
});

export default function HomeScreen() {
  const [activity, setActivity] = useState<"Combined" | "GitHub" | "LeetCode">(
    "Combined",
  );
  const [completed, setCompleted] = useState(false);
  const [selectedDay, setSelectedDay] = useState(82);
  const weeks = useMemo(
    () =>
      Array.from({ length: 13 }, (_, week) =>
        cells.slice(week * 7, week * 7 + 7),
      ),
    [],
  );
  const heatTint =
    activity === "LeetCode"
      ? Palette.blue
      : activity === "GitHub"
        ? "#22C55E"
        : Palette.accent;

  return (
    <Screen>
      <AppHeader eyebrow="MONDAY, MAY 20" title="Good morning, Jordan" />
      <WelcomeCard />

      <View style={styles.metricGrid}>
        <Metric
          label="Developer score"
          value="8,420"
          caption="↑ 12% this week"
          icon="xp"
        />
        <Metric
          label="Coding streak"
          value="12 days"
          caption="Best: 24 days"
          icon="flame"
          color="#F59E0B"
        />
        <Metric
          label="Contributions"
          value="284"
          caption="This year"
          icon="github"
          color={Palette.success}
        />
        <Metric
          label="Problems solved"
          value="146"
          caption="LeetCode total"
          icon="code"
          color={Palette.blue}
        />
      </View>

      <View style={styles.sectionStack}>
        <SectionTitle title="Today's focus" action="2 missions" />
        <Card style={styles.missionCard}>
          <View style={styles.missionHead}>
            <View
              style={[
                styles.missionIcon,
                { backgroundColor: Palette.blueWash },
              ]}
            >
              <Code2 size={17} color={Palette.blue} />
            </View>
            <View style={{ flex: 1 }}>
              <View style={styles.missionTitleRow}>
                <Label>Daily LeetCode challenge</Label>
                <Pill color={Palette.warning}>MEDIUM</Pill>
              </View>
              <Muted style={{ marginTop: 4 }}>Valid Parentheses · 20 min</Muted>
            </View>
          </View>
          <View style={styles.missionBottom}>
            <View style={styles.missionStatus}>
              {completed ? (
                <Check size={14} color={Palette.success} />
              ) : (
                <Target size={14} color={Palette.muted} />
              )}
              <Muted>{completed ? "Completed today" : "Not started"}</Muted>
            </View>
            <Pressable
              onPress={() => setCompleted(!completed)}
              style={[
                styles.missionAction,
                completed && { backgroundColor: Palette.greenWash },
              ]}
            >
              <Text
                style={[
                  styles.missionActionText,
                  completed && { color: Palette.success },
                ]}
              >
                {completed ? "Undo" : "Start"}{" "}
                <ChevronRight
                  size={13}
                  color={completed ? Palette.success : Palette.accent}
                />
              </Text>
            </Pressable>
          </View>
        </Card>
        <Card style={styles.missionCard}>
          <View style={styles.missionHead}>
            <View
              style={[
                styles.missionIcon,
                { backgroundColor: Palette.greenWash },
              ]}
            >
              <Github size={17} color={Palette.success} />
            </View>
            <View style={{ flex: 1 }}>
              <View style={styles.missionTitleRow}>
                <Label>Daily GitHub contribution</Label>
                <Pill color={Palette.success}>ON TRACK</Pill>
              </View>
              <Muted style={{ marginTop: 4 }}>
                devtrack-mobile · 2 commits today
              </Muted>
            </View>
          </View>
          <View style={styles.missionBottom}>
            <View style={styles.missionStatus}>
              <GitCommitHorizontal size={14} color={Palette.success} />
              <Muted>Activity detected</Muted>
            </View>
            <Pressable
              onPress={() => router.navigate("/github" as Href)}
              style={styles.missionAction}
            >
              <Text style={styles.missionActionText}>
                View activity <ChevronRight size={13} color={Palette.accent} />
              </Text>
            </Pressable>
          </View>
        </Card>
      </View>

      <View style={styles.sectionStack}>
        <SectionTitle title="Your consistency" action="Last 12 months" />
        <Card style={styles.heatCard}>
          <View style={styles.heatTop}>
            <View>
              <Text style={styles.heatTotal}>
                186 <Muted>active days</Muted>
              </Text>
              <Muted style={{ marginTop: 3 }}>A little progress adds up.</Muted>
            </View>
            <View style={styles.heatScore}>
              <Flame size={14} color="#FDBA74" />
              <Text style={styles.heatScoreText}>76%</Text>
            </View>
          </View>
          <View style={styles.filterRow}>
            {(["Combined", "GitHub", "LeetCode"] as const).map((item) => (
              <Pressable
                key={item}
                onPress={() => setActivity(item)}
                style={[
                  styles.filterChip,
                  activity === item && styles.filterChipActive,
                ]}
              >
                {activity === item ? <GradientSurface /> : null}
                <Text
                  style={[
                    styles.filterText,
                    activity === item && styles.filterTextActive,
                  ]}
                >
                  {item}
                </Text>
              </Pressable>
            ))}
          </View>
          <View style={styles.heatmapWrap}>
            <View style={styles.dayLabels}>
              {days.map((day, i) => (
                <Text key={i} style={styles.dayLabel}>
                  {i % 2 === 0 ? day : " "}
                </Text>
              ))}
            </View>
            <View style={styles.weeks}>
              {weeks.map((week, weekIndex) => (
                <View key={weekIndex} style={styles.weekColumn}>
                  {week.map((level, dayIndex) => (
                    <Pressable
                      key={dayIndex}
                      onPress={() => setSelectedDay(weekIndex * 7 + dayIndex)}
                      accessibilityLabel={`${level * 2} activities`}
                      style={[
                        styles.heatCell,
                        {
                          backgroundColor:
                            level === 0
                              ? "#1B2230"
                              : `${heatTint}${["", "55", "80", "B0", "FF"][level]}`,
                          borderColor:
                            selectedDay === weekIndex * 7 + dayIndex
                              ? Palette.text
                              : "transparent",
                        },
                      ]}
                    />
                  ))}
                </View>
              ))}
            </View>
          </View>
          <View style={styles.heatFooter}>
            <Text style={styles.heatFooterText}>
              {selectedDay === 82
                ? "Tue, May 14 · 5 activities"
                : `Selected day · ${Math.max(1, (selectedDay * 7) % 9)} activities`}
            </Text>
            <View style={styles.legend}>
              <Text style={styles.legendText}>Less</Text>
              {heatColors.map((color, i) => (
                <View
                  key={i}
                  style={[
                    styles.legendCell,
                    {
                      backgroundColor:
                        i === 0
                          ? color
                          : `${heatTint}${["", "55", "80", "B0", "FF"][i]}`,
                    },
                  ]}
                />
              ))}
              <Text style={styles.legendText}>More</Text>
            </View>
          </View>
        </Card>
      </View>

      <View style={styles.sectionStack}>
        <SectionTitle title="This week" action="View analytics" />
        <Card style={styles.weekCard}>
          <View style={styles.weekTop}>
            <View>
              <Muted>WEEKLY XP</Muted>
              <Text style={styles.weekXp}>
                +340 <Text style={styles.xpSuffix}>XP</Text>
              </Text>
            </View>
            <Pill color={Palette.success}>
              <ArrowUpRight size={11} color={Palette.success} /> 18%
            </Pill>
          </View>
          <View style={styles.miniChart}>
            <View style={{ flex: 1 }}>
              <Muted style={{ marginBottom: 8 }}>XP earned this week</Muted>
              <View style={styles.chartWithLabels}>
                <View style={styles.yLabels}>
                  <Text style={styles.axisText}>120</Text>
                  <Text style={styles.axisText}>60</Text>
                  <Text style={styles.axisText}>0</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <View style={styles.gridLine} />
                  <View style={[styles.gridLine, { top: "50%" }]} />
                  <View style={[styles.gridLine, { top: "100%" }]} />
                  <View style={styles.bars}>
                    {[30, 60, 42, 87, 52, 72, 36].map((height, i) => (
                      <View key={i} style={styles.barSlot}>
                        <View
                          style={[
                            styles.chartBar,
                            {
                              height: `${height}%`,
                              backgroundColor:
                                i === 5 ? Palette.accent : "#3B526D",
                            },
                          ]}
                        />
                        <Text style={styles.axisText}>
                          {["M", "T", "W", "T", "F", "S", "S"][i]}
                        </Text>
                      </View>
                    ))}
                  </View>
                </View>
              </View>
            </View>
          </View>
          <View style={styles.weekStats}>
            <View style={styles.weekStat}>
              <Code2 size={14} color={Palette.blue} />
              <Text style={styles.weekStatValue}>8</Text>
              <Muted>problems</Muted>
            </View>
            <View style={styles.weekDivider} />
            <View style={styles.weekStat}>
              <Github size={14} color={Palette.success} />
              <Text style={styles.weekStatValue}>19</Text>
              <Muted>contributions</Muted>
            </View>
            <View style={styles.weekDivider} />
            <View style={styles.weekStat}>
              <Zap size={14} color={Palette.accent} />
              <Text style={styles.weekStatValue}>86%</Text>
              <Muted>consistency</Muted>
            </View>
          </View>
          <View style={styles.compare}>
            <ArrowDownRight size={13} color={Palette.success} />
            <Text style={styles.compareText}>Problems solved vs last week</Text>
            <Text style={styles.compareValue}>+2</Text>
          </View>
        </Card>
      </View>

      <View style={styles.sectionStack}>
        <SectionTitle
          title="Friends leaderboard"
          action="View all"
          onAction={() => router.navigate("/rankings" as Href)}
        />
        <Card style={styles.friendCard}>
          {[
            {
              name: "Maya Chen",
              handle: "@mayacodes",
              score: "1,240",
              initials: "MC",
              color: "#F472B6",
              rank: "01",
            },
            {
              name: "You",
              handle: "@jordanbuilds",
              score: "1,180",
              initials: "JD",
              color: Palette.accent,
              rank: "02",
            },
            {
              name: "Alex Rivera",
              handle: "@alexr_dev",
              score: "960",
              initials: "AR",
              color: "#38BDF8",
              rank: "03",
            },
          ].map((friend, index) => (
            <View
              key={friend.rank}
              style={[
                styles.friendRow,
                index === 2 && { borderBottomWidth: 0 },
              ]}
            >
              <Text
                style={[styles.friendRank, index === 0 && { color: "#FBBF24" }]}
              >
                {friend.rank}
              </Text>
              <Avatar
                initials={friend.initials}
                color={friend.color}
                size={36}
              />
              <View style={{ flex: 1 }}>
                <Label style={styles.friendName}>{friend.name}</Label>
                <Muted style={styles.friendHandle}>{friend.handle}</Muted>
              </View>
              <Text style={styles.friendScore}>
                {friend.score} <Text style={styles.friendXp}>XP</Text>
              </Text>
            </View>
          ))}
        </Card>
      </View>
      <View style={styles.sampleNote}>
        <View style={styles.sampleDot} />
        <Text style={styles.sampleText}>
          Preview data · Connect your accounts for real stats
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  metricGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  sectionStack: { gap: 14 },
  missionCard: { padding: 14, gap: 13 },
  missionHead: { flexDirection: "row", alignItems: "center", gap: 12 },
  missionIcon: {
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
  },
  missionTitleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  missionBottom: {
    paddingTop: 11,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Palette.border,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  missionStatus: { flexDirection: "row", gap: 6, alignItems: "center" },
  missionAction: { paddingVertical: 5, paddingHorizontal: 8, borderRadius: 8 },
  missionActionText: {
    color: Palette.accent,
    fontSize: 11,
    fontWeight: "700",
    flexDirection: "row",
    alignItems: "center",
  },
  heatCard: { gap: 15 },
  heatTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  heatTotal: { color: Palette.text, fontSize: 21, fontWeight: "700" },
  heatScore: {
    borderWidth: 1,
    borderColor: "#57402A",
    backgroundColor: Palette.orangeWash,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 7,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  heatScoreText: { color: "#FDBA74", fontSize: 12, fontWeight: "700" },
  filterRow: { flexDirection: "row", gap: 6 },
  filterChip: {
    borderRadius: 9,
    paddingVertical: 7,
    paddingHorizontal: 11,
    backgroundColor: Palette.surface,
    borderWidth: 1,
    borderColor: Palette.border,
    overflow: "hidden",
  },
  filterChipActive: {
    backgroundColor: "transparent",
    borderColor: "#54B9D7",
  },
  filterText: { color: Palette.muted, fontSize: 10, fontWeight: "600" },
  filterTextActive: { color: Palette.text, fontWeight: "700" },
  heatmapWrap: { flexDirection: "row", gap: 7 },
  dayLabels: { justifyContent: "space-between", height: 72 },
  dayLabel: { color: Palette.subtle, fontSize: 9, height: 8 },
  weeks: { flex: 1, flexDirection: "row", justifyContent: "space-between" },
  weekColumn: { justifyContent: "space-between", gap: 3 },
  heatCell: { width: 12, height: 8, borderRadius: 2, borderWidth: 1 },
  heatFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  heatFooterText: { color: Palette.muted, fontSize: 10 },
  legend: { flexDirection: "row", alignItems: "center", gap: 3 },
  legendText: { color: Palette.subtle, fontSize: 9, marginHorizontal: 2 },
  legendCell: { width: 8, height: 8, borderRadius: 2 },
  weekCard: { gap: 15 },
  weekTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  weekXp: {
    color: Palette.text,
    fontSize: 24,
    fontWeight: "700",
    marginTop: 3,
  },
  xpSuffix: { color: Palette.muted, fontSize: 12 },
  miniChart: { height: 125 },
  chartWithLabels: { flex: 1, flexDirection: "row", gap: 7 },
  yLabels: { height: 83, justifyContent: "space-between" },
  axisText: { color: Palette.subtle, fontSize: 9 },
  gridLine: {
    height: 1,
    width: "100%",
    backgroundColor: Palette.border,
    position: "absolute",
  },
  bars: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "flex-end",
    height: 83,
  },
  barSlot: {
    height: "100%",
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 5,
  },
  chartBar: { width: 13, maxHeight: "100%", borderRadius: 4 },
  weekStats: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: Palette.border,
    paddingVertical: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },
  weekStat: { alignItems: "center", gap: 4 },
  weekStatValue: { color: Palette.text, fontSize: 14, fontWeight: "700" },
  weekDivider: { width: 1, height: 32, backgroundColor: Palette.border },
  compare: { flexDirection: "row", alignItems: "center", gap: 6 },
  compareText: { color: Palette.muted, fontSize: 10, flex: 1 },
  compareValue: { color: Palette.success, fontSize: 11, fontWeight: "700" },
  friendCard: { paddingHorizontal: 14, paddingVertical: 3 },
  friendRow: {
    minHeight: 62,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: Palette.border,
  },
  friendRank: {
    color: Palette.subtle,
    fontSize: 11,
    fontWeight: "700",
    width: 20,
  },
  friendName: { fontSize: 12 },
  friendHandle: { fontSize: 10, marginTop: 1 },
  friendScore: { color: Palette.text, fontSize: 13, fontWeight: "700" },
  friendXp: { color: Palette.muted, fontSize: 9 },
  sampleNote: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    paddingTop: 1,
  },
  sampleDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Palette.warning,
  },
  sampleText: { color: Palette.subtle, fontSize: 10 },
});
