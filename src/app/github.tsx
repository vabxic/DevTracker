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
} from "@/components/ui";
import { Palette } from "@/constants/theme";
import {
    ExternalLink,
    GitBranch,
    GitCommit,
    GitBranch as Github,
    LockKeyhole,
    Star,
} from "lucide-react-native";
import { useState } from "react";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";

const repositories = [
  {
    name: "devtrack-mobile",
    description: "Developer analytics, all in one place.",
    language: "TypeScript",
    color: "#3178C6",
    commits: "2 commits today",
    stars: 28,
  },
  {
    name: "weekend-algorithms",
    description: "Daily practice, made consistent.",
    language: "Python",
    color: "#3572A5",
    commits: "Updated yesterday",
    stars: 14,
  },
  {
    name: "tiny-ui-kit",
    description: "Small, reusable React Native primitives.",
    language: "JavaScript",
    color: "#F1E05A",
    commits: "Updated 3 days ago",
    stars: 9,
  },
];
const languageStats = [
  { name: "TypeScript", percent: 46, color: Palette.blue },
  { name: "Python", percent: 28, color: "#F59E0B" },
  { name: "JavaScript", percent: 17, color: "#F0D44A" },
  { name: "Other", percent: 9, color: Palette.accent },
];
const activityData = [
  2, 4, 3, 5, 2, 6, 4, 7, 3, 5, 6, 2, 5, 7, 4, 3, 6, 4, 7, 5, 2, 4, 6, 3, 5, 7,
  4, 6,
];

export default function GithubScreen() {
  const [period, setPeriod] = useState<"Week" | "Month" | "Year">("Week");
  const connect = () => Linking.openURL("https://github.com/login");
  return (
    <Screen>
      <AppHeader eyebrow="YOUR CODE, IN CONTEXT" title="GitHub" />
      <Card style={styles.profileCard}>
        <View style={styles.profileRow}>
          <View style={styles.githubMark}>
            <Github size={23} color={Palette.text} />
          </View>
          <View style={{ flex: 1 }}>
            <Label style={styles.profileName}>jordanbuilds</Label>
            <Muted>Connected account · public data</Muted>
          </View>
          <Pill color={Palette.success}>CONNECTED</Pill>
        </View>
        <View style={styles.profileFooter}>
          <Avatar initials="JD" color={Palette.accent} size={26} />
          <Muted>Jordan Dev · joined 2021</Muted>
          <Pressable onPress={connect} style={styles.external}>
            <ExternalLink size={14} color={Palette.muted} />
          </Pressable>
        </View>
      </Card>

      <View style={styles.metrics}>
        <Metric
          label="Contributions"
          value="284"
          caption="this year"
          icon="github"
          color={Palette.success}
        />
        <Metric
          label="Repositories"
          value="18"
          caption="3 recently active"
          icon="code"
        />
      </View>

      <View style={styles.section}>
        <SectionTitle title="Contribution activity" action="See calendar" />
        <Card style={styles.activityCard}>
          <View style={styles.activityTop}>
            <View>
              <Text style={styles.activityValue}>
                19 <Muted>contributions</Muted>
              </Text>
              <Muted style={{ marginTop: 4 }}>May 13 – May 19</Muted>
            </View>
            <View style={styles.periods}>
              {(["Week", "Month", "Year"] as const).map((item) => (
                <Pressable
                  key={item}
                  onPress={() => setPeriod(item)}
                  style={[
                    styles.period,
                    item === period && styles.periodActive,
                  ]}
                >
                  {item === period ? <GradientSurface /> : null}
                  <Text
                    style={[
                      styles.periodText,
                      item === period && styles.periodTextActive,
                    ]}
                  >
                    {item}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
          <View style={styles.spark}>
            <View style={styles.chartBaseline} />
            {activityData.map((value, i) => (
              <View key={i} style={styles.sparkSlot}>
                <View
                  style={[
                    styles.sparkBar,
                    {
                      height: 12 + value * 5,
                      backgroundColor: i === 24 ? Palette.success : "#256548",
                    },
                  ]}
                />
              </View>
            ))}
          </View>
          <View style={styles.chartLabels}>
            <Muted>Mon</Muted>
            <Muted>Wed</Muted>
            <Muted>Fri</Muted>
            <Muted>Sun</Muted>
          </View>
        </Card>
      </View>

      <View style={styles.metrics}>
        <Metric
          label="Public repos"
          value="14"
          caption="Visible to everyone"
          icon="github"
        />
        <Metric
          label="Private repos"
          value="4"
          caption="Private access enabled"
          icon="code"
          color={Palette.blue}
        />
      </View>

      <View style={styles.section}>
        <SectionTitle title="Languages" action="View breakdown" />
        <Card style={{ gap: 15 }}>
          <View style={styles.languageBar}>
            {languageStats.map((lang) => (
              <View
                key={lang.name}
                style={{
                  width: `${lang.percent}%`,
                  backgroundColor: lang.color,
                  height: 7,
                }}
              />
            ))}
          </View>
          {languageStats.map((lang) => (
            <View key={lang.name} style={styles.languageRow}>
              <View
                style={[styles.languageDot, { backgroundColor: lang.color }]}
              />
              <Text style={styles.languageName}>{lang.name}</Text>
              <Muted>{lang.percent}%</Muted>
            </View>
          ))}
        </Card>
      </View>

      <View style={styles.section}>
        <SectionTitle title="Recent repositories" action="All repos" />
        <View style={{ gap: 10 }}>
          {repositories.map((repo) => (
            <Pressable
              key={repo.name}
              onPress={() =>
                Linking.openURL(
                  `https://github.com/${repo.name === "devtrack-mobile" ? "jordanbuilds/devtrack-mobile" : `jordanbuilds/${repo.name}`}`,
                )
              }
            >
              <Card style={styles.repoCard}>
                <View style={styles.repoTop}>
                  <View style={styles.repoSymbol}>
                    <GitBranch size={16} color={Palette.accent} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Label>{repo.name}</Label>
                    <Muted style={styles.repoDesc}>{repo.description}</Muted>
                  </View>
                  <ExternalLink size={14} color={Palette.subtle} />
                </View>
                <View style={styles.repoBottom}>
                  <View style={styles.repoMeta}>
                    <View
                      style={[
                        styles.languageDot,
                        { backgroundColor: repo.color },
                      ]}
                    />
                    <Muted>{repo.language}</Muted>
                  </View>
                  <View style={styles.repoMeta}>
                    <GitCommit size={13} color={Palette.muted} />
                    <Muted>{repo.commits}</Muted>
                  </View>
                  <View style={styles.repoMeta}>
                    <Star size={13} color={Palette.warning} />
                    <Muted>{repo.stars}</Muted>
                  </View>
                </View>
              </Card>
            </Pressable>
          ))}
        </View>
      </View>

      <Card style={styles.privacy}>
        <LockKeyhole size={15} color={Palette.blue} />
        <Text style={styles.privacyText}>
          Private repository insights are only visible to you. Public activity
          is shown according to GitHub settings.
        </Text>
      </Card>
      <Text style={styles.sampleNote}>
        SAMPLE PREVIEW DATA · Last sync today, 9:41 AM
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  profileCard: { gap: 14 },
  profileRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  githubMark: {
    width: 43,
    height: 43,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Palette.elevated,
  },
  profileName: { fontSize: 14, marginBottom: 3 },
  profileFooter: {
    borderTopWidth: 1,
    borderColor: Palette.border,
    paddingTop: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  external: { marginLeft: "auto", padding: 5 },
  metrics: { flexDirection: "row", gap: 10 },
  section: { gap: 14 },
  activityCard: { gap: 15 },
  activityTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  activityValue: { color: Palette.text, fontSize: 20, fontWeight: "700" },
  periods: {
    flexDirection: "row",
    gap: 2,
    backgroundColor: Palette.surface,
    padding: 3,
    borderRadius: 9,
  },
  period: {
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 7,
    overflow: "hidden",
  },
  periodActive: { backgroundColor: "transparent" },
  periodText: { color: Palette.muted, fontSize: 10 },
  periodTextActive: { color: Palette.text, fontWeight: "700" },
  spark: {
    height: 80,
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 4,
    position: "relative",
  },
  chartBaseline: {
    position: "absolute",
    height: 1,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Palette.border,
  },
  sparkSlot: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    height: "100%",
  },
  sparkBar: { width: "85%", borderRadius: 3 },
  chartLabels: { flexDirection: "row", justifyContent: "space-between" },
  languageBar: {
    flexDirection: "row",
    overflow: "hidden",
    gap: 3,
    borderRadius: 6,
  },
  languageRow: { flexDirection: "row", alignItems: "center", gap: 9 },
  languageDot: { width: 8, height: 8, borderRadius: 4 },
  languageName: { color: Palette.text, fontSize: 12, flex: 1 },
  repoCard: { gap: 12, padding: 14 },
  repoTop: { flexDirection: "row", alignItems: "center", gap: 10 },
  repoSymbol: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: Palette.blueWash,
    alignItems: "center",
    justifyContent: "center",
  },
  repoDesc: { marginTop: 3, fontSize: 10 },
  repoBottom: {
    borderTopWidth: 1,
    borderColor: Palette.border,
    paddingTop: 10,
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
  },
  repoMeta: { flexDirection: "row", gap: 5, alignItems: "center" },
  privacy: {
    backgroundColor: Palette.blueWash,
    borderColor: "#293B59",
    flexDirection: "row",
    gap: 10,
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
