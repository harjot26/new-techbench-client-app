import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  useWindowDimensions,
} from "react-native";
import React, { useState } from "react";
import MainLayout from "@/src/components/mainContentComponents/mainLayout";
import {
  Feather,
  Fontisto,
  MaterialCommunityIcons,
  MaterialIcons,
  Octicons,
} from "@expo/vector-icons";
import {
  getBoldPlatForm,
  getRegularPlatForm,
  getSemiBoldPlatForm,
} from "@/src/utils/platform";
import { colors } from "@/src/constants/colors";
import { Bar, CartesianChart } from "victory-native";
import { PieChart } from "react-native-gifted-charts";
import CustomLabelRender from "@/src/components/(dashboard)/customLabelText";
import { useFont } from "@shopify/react-native-skia";
import { Poppins_400Regular } from "@expo-google-fonts/poppins";
import image from "@/src/constants/image";

const Dashboard = () => {
  const { width } = useWindowDimensions();

  const [filter, setFilter] = useState("Active"); // State for Active/In-Active filter

  // Mock Data for Resources based on your image
  const resourcesData = [
    {
      id: "RW#0000016",
      name: "Courtney Henry",
      email: "courtneyhenry@techbench.ai",
      role: "SQL Developer",
      skills: "SQL, Postgre SQL, My SQL",
      hiredBy: "Aakash",
      startDate: "04-02-2023",
      endDate: "24-12-2028",
      daysLeft: "112 days",
      status: "Active",
      image: "https://randomuser.me/api/portraits/women/1.jpg",
    },
    {
      id: "RW#0000018",
      name: "Cameron Williamson",
      email: "cameronwilliamson@techbench.ai",
      role: "SQL Developer",
      skills: "SQL, Postgre SQL, My SQL",
      hiredBy: "Aakash",
      startDate: "04-02-2023",
      endDate: "24-12-2028",
      daysLeft: "40 days",
      status: "Active",
      image: "https://randomuser.me/api/portraits/men/2.jpg",
    },
  ];

  const victoryData = [
    {
      value: 36,
      label: "Jan",
    },
    {
      value: 60,
      label: "Feb",
    },
    {
      value: 50,
      label: "Mar",
    },
    {
      value: 46,
      label: "Apr",
    },
    {
      value: 84,
      label: "May",
    },
  ];

  const pieData = [
    {
      value: 10,
      color: colors.pieChartColors.lightVoilet,
      text: "Front-End Department",
    },
    {
      value: 20,
      color: colors.pieChartColors.semiVoilet,
      text: "Designing Department",
    },
    {
      value: 45,
      color: colors.pieChartColors.semiPink,
      text: "Testing Department",
    },
    { value: 60, color: colors.pieChartColors.voilet, text: "HR Department" },
    {
      value: 75,
      color: colors.pieChartColors.purple,
      text: "Software Department",
    },
  ];

  const font = useFont(Poppins_400Regular);

  return (
    <MainLayout>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/** Card Data */}
        <View
          className={`w-full h-fit max-h-fit flex flex-row flex-wrap bg-white gap-y-4`}
        >
          <View className={`w-1/2 pr-2`}>
            <View
              className={`w-full min-h-fit h-44 rounded-md px-5 gap-2 items-center justify-center border border-Gray-neutralGray`}
            >
              <View className="w-8 h-8 rounded-md bg-Primary items-center justify-center">
                <Feather name="users" size={20} color={"white"} />
              </View>
              <View className={`items-center`}>
                <Text
                  className={`${getRegularPlatForm} text-black-chineseBlack text-sm`}
                >
                  Total Resources
                </Text>
                <Text
                  className={`${getRegularPlatForm} text-Gray-dustGray text-xs`}
                >
                  Available for Hiring
                </Text>
              </View>

              <View className={`items-center`}>
                <Text
                  className={`${getRegularPlatForm} text-Gray-dustGray text-xs`}
                >
                  Resources
                </Text>

                <Text
                  className={`${getSemiBoldPlatForm("medium")} text-Primary text-2xl`}
                >
                  45
                </Text>
              </View>
            </View>
          </View>
          <View className={`w-1/2 pl-2`}>
            <View
              className={`w-full min-h-fit h-44 rounded-md px-5 gap-2 items-center justify-center border border-Gray-neutralGray`}
            >
              <View className="w-8 h-8 rounded-md bg-Primary items-center justify-center">
                <Feather name="user-check" size={20} color={"white"} />
              </View>
              <View className={`items-center`}>
                <Text
                  className={`${getRegularPlatForm} text-black-chineseBlack text-sm`}
                >
                  Active Resources
                </Text>
                <Text
                  className={`${getRegularPlatForm} text-Gray-dustGray text-xs`}
                >
                  Hired Resources
                </Text>
              </View>

              <View className={`items-center`}>
                <Text
                  className={`${getRegularPlatForm} text-Gray-dustGray text-xs`}
                >
                  Resources
                </Text>

                <Text
                  className={`${getSemiBoldPlatForm("medium")} text-Primary text-2xl`}
                >
                  40
                </Text>
              </View>
            </View>
          </View>
          <View className={`w-1/2 pr-2`}>
            <View
              className={`w-full min-h-fit h-44 rounded-md px-5 gap-2 items-center justify-center border border-Gray-neutralGray`}
            >
              <View className="w-8 h-8 rounded-md bg-Primary items-center justify-center">
                <MaterialIcons
                  name="playlist-add-check"
                  size={20}
                  color={"white"}
                />
              </View>
              <View className={`items-center`}>
                <Text
                  className={`${getRegularPlatForm} text-black-chineseBlack text-sm`}
                >
                  Shortlist
                </Text>
                <Text
                  className={`${getRegularPlatForm} text-Gray-dustGray text-xs`}
                >
                  For Screening
                </Text>
              </View>

              <View className={`items-center`}>
                <Text
                  className={`${getRegularPlatForm} text-Gray-dustGray text-xs`}
                >
                  Resources
                </Text>

                <Text
                  className={`${getSemiBoldPlatForm("medium")} text-Primary text-2xl`}
                >
                  10
                </Text>
              </View>
            </View>
          </View>
          <View className={`w-1/2 pl-2`}>
            <View
              className={`w-full min-h-fit h-44 rounded-md px-5 gap-2 items-center justify-center border border-Gray-neutralGray`}
            >
              <View className="w-8 h-8 rounded-md bg-Primary items-center justify-center">
                <Feather name="user" size={20} color={"white"} />
              </View>
              <View className={`items-center`}>
                <Text
                  className={`${getRegularPlatForm} text-black-chineseBlack text-sm`}
                >
                  Sub Users
                </Text>
                <Text
                  className={`${getRegularPlatForm} text-Gray-dustGray text-xs`}
                >
                  Created
                </Text>
              </View>

              <View className={`items-center`}>
                <Text
                  className={`${getRegularPlatForm} text-Gray-dustGray text-xs`}
                >
                  Users
                </Text>

                <Text
                  className={`${getSemiBoldPlatForm("medium")} text-Primary text-2xl`}
                >
                  12
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/** Chart Data */}

        {/** Resource Spend Hours chart data */}
        <View
          className={`border border-Gray-neutralGray w-full h-fit max-h-fit gap-2 py-2 rounded-md px-5 mt-4`}
        >
          <View className={`flex flex-row items-center gap-4`}>
            <Octicons
              name="clock"
              size={width >= 430 ? 20 : 16}
              color={colors.primary}
            />
            <Text
              className={`${getRegularPlatForm} text-lg lg:text-2xl text-Black-semiBlack`}
            >
              Resources Hours
            </Text>
          </View>
          <View
            className={`flex flex-row w-full items-center justify-start gap-2  h-10 max-h-fit  bg-lime-300.`}
          >
            <TouchableOpacity
              className={`flex flex-row  w-1/3 h-full items-center justify-around border border-Primary rounded-md`}
            >
              <Text
                className={`${getRegularPlatForm} text-sm lg:text-lg text-black-chineseBlack`}
              >
                2025
              </Text>
              <MaterialIcons
                name="keyboard-arrow-down"
                size={16}
                color={colors.primary}
              />
            </TouchableOpacity>
            <TouchableOpacity
              className={`flex flex-row w-1/3 h-full items-center justify-around border border-Primary rounded-md`}
            >
              <Text
                className={`${getRegularPlatForm} text-sm lg:text-lg text-black-chineseBlack`}
              >
                Jan-May
              </Text>
              <MaterialIcons
                name="keyboard-arrow-down"
                size={16}
                color={colors.primary}
              />
            </TouchableOpacity>
          </View>
          {/** Charts are over here: */}
          <View className="w-fit h-96 max-h-fit mt-6">
            <CartesianChart
              data={victoryData}
              xKey="label"
              yKeys={["value"]}
              domainPadding={{ left: 50, right: 50, top: 30 }}
              axisOptions={{
                font,
              }}
            >
              {({ points, chartBounds }) => (
                <Bar
                  chartBounds={chartBounds}
                  points={points.value}
                  roundedCorners={{
                    topLeft: 5,
                    topRight: 5,
                  }}
                  color={colors.primary}
                  barWidth={width <= 400 ? 40 : 60}
                />
              )}
            </CartesianChart>
          </View>
        </View>

        {/** Resources by Department */}
        <View
          className={`border border-Gray-neutralGray w-full h-fit max-h-fit gap-2 py-4 rounded-md px-5 mt-4`}
        >
          {/** Text and Icon Content */}
          <View className={`flex flex-row gap-4 items-center`}>
            <Fontisto
              name="pie-chart-2"
              size={width >= 430 ? 20 : 16}
              color={colors.primary}
            />
            <Text
              className={`${getRegularPlatForm} text-lg lg:text-2xl text-Black-semiBlack`}
            >
              Resources by Department
            </Text>
          </View>

          {/** Button Content */}
          <TouchableOpacity
            className={`flex flex-row  w-1/3 h-10 max-h-fit items-center justify-around border border-Primary rounded-md`}
          >
            <Text
              className={`${getRegularPlatForm} text-sm lg:text-lg text-black-chineseBlack`}
            >
              2025
            </Text>
            <MaterialIcons
              name="keyboard-arrow-down"
              size={16}
              color={colors.primary}
            />
          </TouchableOpacity>

          {/** Pie Chart Content */}
          <View
            className={`w-fit h-fit max-h-fit mt-6 bg-lime-200. flex items-center justify-center`}
          >
            <PieChart data={pieData} />
            <View
              className={`w-full mt-6 flex flex-row flex-wrap gap-2 items-center justify-center`}
            >
              {pieData.map((item) => (
                <CustomLabelRender
                  key={item.text}
                  label={item.text}
                  color={item.color}
                />
              ))}
            </View>
          </View>
        </View>

        {/** Card Data */}
        <View
          className={`w-full h-fit max-h-fit flex flex-row flex-wrap gap-y-4 pb-10. mt-4`}
        >
          <View className={`w-1/2 pr-2`}>
            <View
              className={`   min-h-fit h-32  flex flex-col items-center justify-center border border-Gray-neutralGray rounded-md px-4`}
            >
              <View
                className={`bg-Primary w-12 h-12 items-center justify-center rounded-md`}
              >
                <MaterialCommunityIcons
                  name="playlist-check"
                  size={28}
                  color={"white"}
                />
              </View>

              <Text className={` text-center`}>Recent Purchase Orders</Text>
            </View>
          </View>

          <View className={`w-1/2 pl-2`}>
            <View
              className={` min-h-fit h-32  flex flex-col items-center justify-center border border-Gray-neutralGray rounded-md px-4`}
            >
              <View
                className={`bg-Primary w-12 h-12 items-center justify-center rounded-md`}
              >
                <MaterialCommunityIcons
                  name="playlist-check"
                  size={28}
                  color={"white"}
                />
              </View>
              <Text className={` text-center`}>Schedule</Text>
            </View>
          </View>

          <View className={`w-1/2 pr-2`}>
            <View
              className={` min-h-fit h-32  flex flex-col items-center justify-center border border-Gray-neutralGray rounded-md px-4`}
            >
              <View
                className={`bg-Primary w-12 h-12 items-center justify-center rounded-md`}
              >
                <MaterialCommunityIcons
                  name="playlist-check"
                  size={28}
                  color={"white"}
                />
              </View>
              <Text className={` text-center`}>Pending TimeSheets</Text>
            </View>
          </View>

          <View className={`w-1/2 pl-2`}>
            <View
              className={` min-h-fit h-32  flex flex-col items-center justify-center border border-Gray-neutralGray rounded-md px-4`}
            >
              <View
                className={`bg-Primary w-12 h-12 items-center justify-center rounded-md`}
              >
                <MaterialCommunityIcons
                  name="playlist-check"
                  size={28}
                  color={"white"}
                />
              </View>
              <Text className={` text-center`}>Pending Invoices</Text>
            </View>
          </View>
        </View>

        {/** Resources Active and Inactive */}
        {/** Resources Section Header with Toggle Filter */}
        <View className="mt-8 px-2">
          <View className="flex flex-row items-center gap-2 mb-4">
            <Fontisto
              name="pie-chart-2"
              size={width >= 430 ? 20 : 16}
              color={colors.primary}
            />
            <Text
              className={`${getBoldPlatForm("medium")} text-lg text-black-chineseBlack`}
            >
              Resources
            </Text>
          </View>

          {/* Filter Toggles */}
          <View className="flex flex-row items-center gap-6 mb-6">
            <TouchableOpacity
              onPress={() => setFilter("Active")}
              className="flex flex-row items-center gap-2"
            >
              <MaterialIcons
                name={
                  filter === "Active" ? "check-box" : "check-box-outline-blank"
                }
                size={20}
                color={colors.primary}
              />
              <Text className={`${getRegularPlatForm} text-sm text-gray-600`}>
                Active
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setFilter("In-Active")}
              className="flex flex-row items-center gap-2"
            >
              <MaterialIcons
                name={
                  filter === "In-Active"
                    ? "check-box"
                    : "check-box-outline-blank"
                }
                size={20}
                color={colors.primary}
              />
              <Text className={`${getRegularPlatForm} text-sm text-gray-600`}>
                In-Active
              </Text>
            </TouchableOpacity>
          </View>

          {/* Resource Cards Mapping */}
          <View className="gap-y-4 pb-10">
            {resourcesData.map((item, index) => (
              <View
                key={index}
                className="w-full bg-white border border-Gray-neutralGray rounded-xl p-4 shadow-sm"
              >
                <View className="flex flex-row justify-between">
                  <View className="flex flex-row gap-3">
                    {/* <Image source={image.userImage} className="w-12 h-12 rounded-full" /> */}
                    <View>
                      <Text
                        className={`${getBoldPlatForm("medium")} text-sm text-black-chineseBlack`}
                      >
                        {item.name}
                      </Text>
                      <Text
                        className={`${getRegularPlatForm} text-xs text-Gray-dustGray`}
                      >
                        {item.email}
                      </Text>
                    </View>
                  </View>
                  <View className="bg-red-100 px-3 h-8 items-center justify-center rounded-full">
                    <Text className="text-red-500 text-xs font-bold">
                      {item.daysLeft}
                    </Text>
                  </View>
                </View>

                <View className="mt-3">
                  <Text
                    className={`${getBoldPlatForm("medium")} text-sm text-black-chineseBlack`}
                  >
                    {item.id}
                  </Text>
                  <Text className={`${getBoldPlatForm("bold")} text-sm mt-1`}>
                    {item.role}
                  </Text>
                  <Text
                    className={`${getRegularPlatForm} text-xs text-Gray-dustGray mt-0.5`}
                  >
                    {item.skills}
                  </Text>
                </View>

                <View className="border-t border-gray-100 mt-4 pt-3 flex flex-row justify-between">
                  <View>
                    <Text className="text-[10px] text-Gray-dustGray uppercase">
                      Hired By:
                    </Text>
                    <Text
                      className={`${getRegularPlatForm} text-xs text-black-chineseBlack`}
                    >
                      {item.hiredBy}
                    </Text>
                  </View>
                  <View className="items-center">
                    <Text className="text-[10px] text-Gray-dustGray uppercase">
                      Start Date:
                    </Text>
                    <Text
                      className={`${getRegularPlatForm} text-xs text-black-chineseBlack`}
                    >
                      {item.startDate}
                    </Text>
                  </View>
                  <View className="items-end">
                    <Text className="text-[10px] text-Gray-dustGray uppercase">
                      End Date:
                    </Text>
                    <Text
                      className={`${getRegularPlatForm} text-xs text-black-chineseBlack`}
                    >
                      {item.endDate}
                    </Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </MainLayout>
  );
};

export default Dashboard;
