import { Palette } from "@/constants/theme";
import { Tabs } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
    Code2,
    GitBranch as Github,
    Home,
    Trophy,
    Users,
} from "lucide-react-native";

export default function TabLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: Palette.accent,
          tabBarInactiveTintColor: Palette.subtle,
          tabBarLabelStyle: {
            fontSize: 9,
            fontWeight: "600",
            marginBottom: 1,
          },
          tabBarIconStyle: { marginTop: 1 },
          tabBarStyle: {
            height: 66,
            paddingTop: 7,
            paddingBottom: 7,
            backgroundColor: Palette.surface,
            borderTopColor: Palette.border,
            borderTopWidth: 1,
            elevation: 0,
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({ color, size }) => <Home color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="github"
          options={{
            title: "GitHub",
            tabBarIcon: ({ color, size }) => (
              <Github color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="leetcode"
          options={{
            title: "LeetCode",
            tabBarIcon: ({ color, size }) => (
              <Code2 color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="rankings"
          options={{
            title: "Rankings",
            tabBarIcon: ({ color, size }) => (
              <Trophy color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="friends"
          options={{
            title: "Friends",
            tabBarIcon: ({ color, size }) => (
              <Users color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen name="explore" options={{ href: null }} />
      </Tabs>
    </>
  );
}
