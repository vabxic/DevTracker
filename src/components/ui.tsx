import { Palette } from "@/constants/theme";
import {
  ArrowRight,
  Bell,
  Code2,
  Flame,
  GitCommitHorizontal,
  GitBranch as Github,
  Zap,
} from "lucide-react-native";
import type { ReactNode } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type ScrollViewProps,
  type TextProps,
  type ViewProps,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, {
  Defs,
  Path,
  Rect,
  Stop,
  LinearGradient as SvgLinearGradient,
} from "react-native-svg";

export function Screen({
  children,
  contentStyle,
  ...props
}: ScrollViewProps & { contentStyle?: ViewProps["style"] }) {
  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, contentStyle]}
        {...props}
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export function GradientSurface({
  kind = "primary",
}: {
  kind?: "primary" | "hero";
}) {
  const isHero = kind === "hero";

  return (
    <Svg
      width="100%"
      height="100%"
      viewBox="0 0 360 180"
      preserveAspectRatio="none"
      style={StyleSheet.absoluteFill}
      pointerEvents="none"
    >
      <Defs>
        <SvgLinearGradient
          id={isHero ? "sport-tech-hero" : "sport-tech-primary"}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <Stop
            offset="0%"
            stopColor={isHero ? "#52617A" : Palette.accent}
            stopOpacity={isHero ? 0.4 : 1}
          />
          <Stop
            offset="100%"
            stopColor={isHero ? "#273B56" : Palette.accentEnd}
            stopOpacity={isHero ? 0.18 : 1}
          />
        </SvgLinearGradient>
      </Defs>
      {isHero ? (
        <Path d="M190 0 H360 V180 H72 Z" fill="url(#sport-tech-hero)" />
      ) : (
        <Rect
          x="0"
          y="0"
          width="360"
          height="180"
          rx="14"
          fill="url(#sport-tech-primary)"
        />
      )}
    </Svg>
  );
}

export function AppHeader({
  eyebrow,
  title,
  action = "bell",
}: {
  eyebrow?: string;
  title: string;
  action?: "bell" | "profile" | "none";
}) {
  return (
    <View style={styles.header}>
      <View style={styles.brandRow}>
        <View style={styles.logo}>
          <GradientSurface />
          <Code2 size={17} color={Palette.text} strokeWidth={2.5} />
        </View>
        <Text style={styles.brand}>devtrack</Text>
        <View style={styles.beta}>
          <Text style={styles.betaText}>BETA</Text>
        </View>
      </View>
      <View style={styles.headingRow}>
        <View style={{ flex: 1 }}>
          {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
          <Text style={styles.pageTitle}>{title}</Text>
        </View>
        {action === "bell" ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Notifications"
            style={styles.iconButton}
          >
            <Bell size={19} color={Palette.text} />
            <View style={styles.dot} />
          </Pressable>
        ) : null}
        {action === "profile" ? (
          <Avatar initials="JD" color={Palette.accent} size={42} />
        ) : null}
      </View>
    </View>
  );
}

export function Avatar({
  initials,
  color = Palette.blue,
  size = 40,
}: {
  initials: string;
  color?: string;
  size?: number;
}) {
  return (
    <View
      style={[
        styles.avatar,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: `${color}26`,
          borderColor: `${color}55`,
        },
      ]}
    >
      <Text style={[styles.avatarText, { color, fontSize: size * 0.32 }]}>
        {initials}
      </Text>
    </View>
  );
}

export function Card({ children, style, ...props }: ViewProps) {
  return (
    <View style={[styles.card, style]} {...props}>
      {children}
    </View>
  );
}
export function Label({ children, style, ...props }: TextProps) {
  return (
    <Text style={[styles.label, style]} {...props}>
      {children}
    </Text>
  );
}
export function Muted({ children, style, ...props }: TextProps) {
  return (
    <Text style={[styles.muted, style]} {...props}>
      {children}
    </Text>
  );
}
export function SectionTitle({
  title,
  action,
  onAction,
}: {
  title: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <View style={styles.sectionTitle}>
      <Text style={styles.sectionHeading}>{title}</Text>
      {action ? (
        <Pressable onPress={onAction} style={styles.inlineAction}>
          <Text style={styles.actionText}>{action}</Text>
          <ArrowRight size={14} color={Palette.accent} />
        </Pressable>
      ) : null}
    </View>
  );
}
export function Pill({
  children,
  color = Palette.accent,
  background,
}: {
  children: ReactNode;
  color?: string;
  background?: string;
}) {
  return (
    <View
      style={[
        styles.pill,
        {
          backgroundColor: background ?? `${color}1A`,
          borderColor: `${color}35`,
        },
      ]}
    >
      <Text style={[styles.pillText, { color }]}>{children}</Text>
    </View>
  );
}
export function ActionButton({
  label,
  onPress,
  variant = "primary",
  icon,
}: {
  label: string;
  onPress?: () => void;
  variant?: "primary" | "secondary";
  icon?: ReactNode;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        variant === "primary" ? styles.primaryButton : styles.secondaryButton,
        pressed && styles.buttonPressed,
      ]}
    >
      {variant === "primary" ? <GradientSurface /> : null}
      {icon}
      {
        <Text
          style={[
            styles.buttonText,
            variant === "secondary" && { color: Palette.text },
          ]}
        >
          {label}
        </Text>
      }
    </Pressable>
  );
}
export function Metric({
  label,
  value,
  caption,
  color = Palette.text,
  icon,
}: {
  label: string;
  value: string;
  caption?: string;
  color?: string;
  icon?: "flame" | "github" | "code" | "xp";
}) {
  const Icon =
    icon === "flame"
      ? Flame
      : icon === "github"
        ? Github
        : icon === "code"
          ? Code2
          : Zap;
  return (
    <Card style={styles.metricCard}>
      <View style={styles.metricTop}>
        <Muted style={styles.metricLabel}>{label}</Muted>
        {icon ? (
          <Icon
            size={15}
            color={color === Palette.text ? Palette.accent : color}
          />
        ) : null}
      </View>
      <Text style={styles.metricValue}>{value}</Text>
      {caption ? <Muted style={styles.metricCaption}>{caption}</Muted> : null}
    </Card>
  );
}
export function ProgressBar({
  value,
  color = Palette.accent,
  height = 6,
}: {
  value: number;
  color?: string;
  height?: number;
}) {
  return (
    <View style={[styles.progressTrack, { height }]}>
      <View
        style={[
          styles.progressFill,
          { width: `${Math.min(value, 100)}%`, backgroundColor: color },
        ]}
      />
    </View>
  );
}
export function StatLine({
  icon,
  label,
  value,
  color = Palette.muted,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  color?: string;
}) {
  return (
    <View style={styles.statLine}>
      <View style={styles.statLabel}>
        {icon}
        <Muted>{label}</Muted>
      </View>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
    </View>
  );
}
export function MiniBars({
  values,
  color = Palette.accent,
  activeIndex = values.length - 1,
}: {
  values: number[];
  color?: string;
  activeIndex?: number;
}) {
  const max = Math.max(...values, 1);
  return (
    <View style={styles.bars}>
      {values.map((value, index) => (
        <View key={index} style={styles.barSlot}>
          <View
            style={[
              styles.bar,
              {
                height: 12 + (value / max) * 50,
                backgroundColor: index === activeIndex ? color : `${color}50`,
              },
            ]}
          />
        </View>
      ))}
    </View>
  );
}

export function WelcomeCard() {
  return (
    <Card style={styles.welcomeCard}>
      <GradientSurface kind="hero" />
      <View style={styles.welcomeOrb} />
      <View style={styles.welcomeHeader}>
        <View>
          <Muted style={{ color: "#B8D7E8" }}>YOUR DEVELOPER LEVEL</Muted>
          <Text style={styles.levelText}>
            Level 12 <Text style={styles.levelSub}>· Pathfinder</Text>
          </Text>
        </View>
        <View style={styles.levelBadge}>
          <Zap size={17} color="#D6F7FF" fill="#D6F7FF" />
        </View>
      </View>
      <View style={styles.xpRow}>
        <Text style={styles.xpText}>
          2,480 <Text style={{ color: "#B8D7E8", fontSize: 12 }}>XP</Text>
        </Text>
        <Muted style={{ color: "#B8D7E8" }}>520 XP to Level 13</Muted>
      </View>
      <View style={styles.xpTrack}>
        <View style={styles.xpFill} />
      </View>
      <View style={styles.welcomeFooter}>
        <View style={styles.welcomeMeta}>
          <Flame size={15} color="#FDBA74" />
          <Text style={styles.welcomeMetaText}>12 day streak</Text>
        </View>
        <View style={styles.welcomeMeta}>
          <GitCommitHorizontal size={15} color="#79DDF5" />
          <Text style={styles.welcomeMetaText}>Top 8% this week</Text>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Palette.background },
  content: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 28,
    gap: 22,
    maxWidth: 720,
    width: "100%",
    alignSelf: "center",
  },
  header: { gap: 17 },
  brandRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  logo: {
    width: 27,
    height: 27,
    borderRadius: 9,
    backgroundColor: Palette.accent,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  brand: {
    color: Palette.text,
    fontSize: 17,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  beta: {
    borderWidth: 1,
    borderColor: Palette.border,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 5,
    marginLeft: 2,
  },
  betaText: {
    color: Palette.subtle,
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 0.8,
  },
  headingRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  eyebrow: {
    color: Palette.muted,
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  pageTitle: {
    color: Palette.text,
    fontSize: 26,
    lineHeight: 32,
    fontWeight: "700",
    letterSpacing: -0.7,
  },
  iconButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#425069",
    backgroundColor: Palette.card,
    shadowColor: "#0C1422",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.22,
    shadowRadius: 8,
    elevation: 3,
    alignItems: "center",
    justifyContent: "center",
  },
  dot: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: Palette.accent,
    borderWidth: 1,
    borderColor: Palette.surface,
  },
  avatar: { alignItems: "center", justifyContent: "center", borderWidth: 1 },
  avatarText: { fontWeight: "800" },
  card: {
    backgroundColor: Palette.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#3B4659",
    padding: 16,
    overflow: "hidden",
    shadowColor: "#111827",
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.2,
    shadowRadius: 13,
    elevation: 4,
  },
  label: { color: Palette.text, fontSize: 14, fontWeight: "600" },
  muted: { color: Palette.muted, fontSize: 12, lineHeight: 18 },
  sectionTitle: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: -11,
  },
  sectionHeading: {
    color: Palette.text,
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: -0.2,
  },
  inlineAction: { flexDirection: "row", alignItems: "center", gap: 4 },
  actionText: { color: Palette.accent, fontSize: 12, fontWeight: "600" },
  pill: {
    alignSelf: "flex-start",
    borderWidth: 1,
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 10,
  },
  pillText: { fontSize: 10, fontWeight: "700" },
  button: {
    minHeight: 42,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 14,
    overflow: "hidden",
    shadowColor: "#0C1422",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.28,
    shadowRadius: 8,
    elevation: 4,
  },
  primaryButton: { backgroundColor: "transparent" },
  secondaryButton: {
    backgroundColor: Palette.card,
    borderWidth: 1,
    borderColor: "#435069",
  },
  buttonText: { color: "#fff", fontSize: 12, fontWeight: "700" },
  buttonPressed: { opacity: 0.86, transform: [{ scale: 0.99 }] },
  metricCard: { flex: 1, minWidth: 135, padding: 14, gap: 7 },
  metricTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  metricLabel: { fontSize: 10 },
  metricValue: {
    color: Palette.text,
    fontSize: 23,
    fontWeight: "700",
    letterSpacing: -0.6,
  },
  metricCaption: { fontSize: 10 },
  progressTrack: {
    backgroundColor: Palette.elevated,
    borderRadius: 8,
    overflow: "hidden",
  },
  progressFill: { height: "100%", borderRadius: 8 },
  statLine: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 9,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Palette.border,
  },
  statLabel: { flexDirection: "row", alignItems: "center", gap: 8 },
  statValue: { fontSize: 12, fontWeight: "700" },
  bars: { flexDirection: "row", alignItems: "flex-end", height: 74, gap: 7 },
  barSlot: { flex: 1, justifyContent: "flex-end", height: "100%" },
  bar: { width: "100%", borderRadius: 5 },
  welcomeCard: {
    backgroundColor: "#29364A",
    borderColor: "#53647A",
    padding: 18,
    gap: 13,
  },
  welcomeOrb: {
    position: "absolute",
    right: -25,
    top: -55,
    width: 150,
    height: 150,
    borderRadius: 100,
    backgroundColor: "#2387B3",
    opacity: 0.14,
  },
  welcomeHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  levelText: {
    color: Palette.text,
    fontSize: 20,
    fontWeight: "700",
    marginTop: 3,
  },
  levelSub: { color: "#B8D7E8", fontSize: 13, fontWeight: "500" },
  levelBadge: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#31506A",
    alignItems: "center",
    justifyContent: "center",
  },
  xpRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  xpText: { color: Palette.text, fontSize: 14, fontWeight: "700" },
  xpTrack: {
    height: 6,
    borderRadius: 8,
    backgroundColor: "#1B2230",
    overflow: "hidden",
  },
  xpFill: {
    width: "83%",
    height: "100%",
    backgroundColor: Palette.accent,
    borderRadius: 8,
  },
  welcomeFooter: { flexDirection: "row", gap: 18, marginTop: 1 },
  welcomeMeta: { flexDirection: "row", alignItems: "center", gap: 6 },
  welcomeMetaText: { color: "#E4F0F8", fontSize: 11, fontWeight: "600" },
});
