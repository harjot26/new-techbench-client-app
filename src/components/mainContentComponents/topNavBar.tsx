import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import React from "react";
import { usePathname, useRouter } from "expo-router";
import {
  AntDesign,
  Entypo,
  EvilIcons,
  Feather,
  FontAwesome,
  FontAwesome5,
  FontAwesome6,
  Fontisto,
  Foundation,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
  Octicons,
  SimpleLineIcons,
  Zocial,
} from "@expo/vector-icons";
import { colors } from "@/src/constants/colors";

const IconComponents = {
  feather: Feather,
  antDesign: AntDesign,
  entypo: Entypo,
  evilIcons: EvilIcons,
  fontAwesome: FontAwesome,
  fa5: FontAwesome5,
  fa6: FontAwesome6,
  fontisto: Fontisto,
  found: Foundation,
  ion: Ionicons,
  materialCommunityIcons: MaterialCommunityIcons,
  materialIcons: MaterialIcons,
  oct: Octicons,
  simple: SimpleLineIcons,
  zocial: Zocial,
};

interface NavItem {
  label: string;
  route: string;
  icon: {
    family: keyof typeof IconComponents;
    name: string;
  };
}

const TopNavBar = () => {
  const router = useRouter();
  const pathName = usePathname();

  const navItems: NavItem[] = [
    {
      label: "Shortlist",
      icon: { family: "feather", name: "home" },
      route: "/shortlist", // Always put path like this to access the route
    },
    {
      label: "Procurement",
      icon: { family: "materialIcons", name: "shopping-bag" },
      route: "/procurement",
    },
    {
      label: "Purchase Order",
      icon: { family: "ion", name: "document-text-outline" },
      route: "/purchaseOrder",
    },
    {
      label: "Invoices",
      icon: { family: "feather", name: "file-text" },
      route: "/invoices",
    },
    {
      label: "Sub Users",
      icon: { family: "feather", name: "users" },
      route: "/subUsers",
    },
    {
      label: "Manager Profiles",
      icon: { family: "feather", name: "user-check" },
      route: "/managerProfile",
    },
    {
      label: "Feedback",
      icon: { family: "materialIcons", name: "feedback" },
      route: "/feedback",
    },
    {
      label: "Escalation",
      icon: { family: "feather", name: "alert-triangle" },
      route: "/escalation",
    },
    {
      label: "Revision",
      icon: { family: "feather", name: "refresh-cw" },
      route: "/revision",
    },
    {
      label: "Tesing Learning",
      icon: { family: "feather", name: "alert-triangle" },
      route: "/testingLearning",
    },
  ];

  // Check if current route is active or not:
  const isActive = (route: string) => {
    return pathName === route;
  };

  return (
    <View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className=" bg-white"
        contentContainerStyle={{ gap: 20 }}
      >
        {navItems.map((item, index) => {
          const active = isActive(item.route);
          const IconComponent = IconComponents[item.icon.family];

          return (
            <TouchableOpacity
              key={index}
              onPress={() => router.push(item.route as any)}
              className="pb-2 relative"
            >
              <View className="items-center gap-1">
                <IconComponent
                  name={item.icon.name as any}
                  size={24}
                  color={active ? colors.primary : colors.blue.oceanHaze}
                />

                <Text
                  className={`text-sm ${active ? "text-Primary" : "text-blue-oceanHaze"}`}
                >
                  {item.label}
                </Text>
              </View>

              {/** Active Indicator line */}
              {active && (
                <View className="absolute -bottom-0 left-0 right-0 h-1 bg-Primary rounded-t-full" />
              )}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default TopNavBar;
