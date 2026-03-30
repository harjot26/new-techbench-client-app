import React, { useEffect, useState, useMemo } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Image,
  TouchableOpacity,
  Alert,
  useWindowDimensions,
  StyleSheet,
  Modal,
} from "react-native";
import { MaterialIcons, Feather } from "@expo/vector-icons";
import MainLayout from "@/src/components/mainContentComponents/mainLayout";
import CustomModalPopUp from "@/src/components/globalComponents/customModalPopUp";
import { colors } from "@/src/constants/colors";
import { getSemiBoldPlatForm, getRegularPlatForm } from "@/src/utils/platform";
import image from "@/src/constants/image";
import TimesheetApprovalContent from "@/src/components/(timeSheetComponent)/timeSheetPopUp";
import formatError from "@/src/utils/formatError";
import api from "@/src/api/axios";
import { API_ROUTES } from "@/src/config/api-routes";
import { Dropdown } from "react-native-element-dropdown";
import {
  clientMainTimesheetsType,
  TimesheetResourceMetaInfo,
  TimesheetResources,
} from "@/src/interface/search.interface";
import ResourceEscalationPopup from "@/src/components/(timeSheetComponent)/resourceEscalationPopUp";
import RaiseQueryPopup from "@/src/components/(timeSheetComponent)/raiseQueryPopu";
import TimesheetRaiseQueryPopup from "@/src/components/(timeSheetComponent)/raiseQueryPopu";

type WeekItem = { label: string; value: number };
type YearItem = { label: string; value: number };
type filterPoc = {
  [key: number]: clientMainTimesheetsType[];
};

const Timesheet = () => {
  const { height: screenHeight } = useWindowDimensions();
  const weekListHeight = Math.min(320, Math.floor(screenHeight * 0.45));
  const [mainTimeSheets, setMainTimeSheets] = useState<
    clientMainTimesheetsType[]
  >([]);
  const [resources, setResources] = useState<TimesheetResources>({});

  // States and func for Resource Escalatiuon
  const [resourceEscalateVisible, setResourceEscalateVisible] = useState<{
    visible: boolean;
    pocId: number;
    resourceId: number;
  } | null>(null);

  const openResourceEscalation = (pocId: number, resourceId: number) => {
    setResourceEscalateVisible({ visible: true, pocId, resourceId });
  };

  // States for Query:
  const [timesheetRaiseQuery, setTimesheetRaiseQuery] = useState<{
    resourceData: TimesheetResourceMetaInfo;
    weekTimesheet: clientMainTimesheetsType;
    visible: boolean;
  } | null>(null);

  // const [selectedResource, setSelectedResource] = useState();
  const [selectedPOC, setSelectedPOC] = useState<number | null>(null);
  const [selectedResource, setSelectedResource] = useState<number | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const [selectedWeek, setSelectedWeek] = useState<number>(1);
  const [isWeekFocus, setIsWeekFocus] = useState(false);

  const [selectedYear, setSelectedYear] = useState<number>(
    new Date().getFullYear(),
  );
  const [showYearList, setShowYearList] = useState(false);

  const weekOptions = useMemo<WeekItem[]>(() => {
    return Array.from({ length: 52 }, (_, i) => ({
      label: `Week ${i + 1}`,
      value: i + 1,
    }));
  }, []);

  const yearOptions = useMemo<YearItem[]>(() => {
    const len = new Date().getFullYear() + 1 - 2020;
    return Array.from({ length: len }).map((y, indx) => ({
      label: `${2020 + indx}`,
      value: 2020 + indx,
    }));
  }, []);

  // Helper to handle the POC card click for inline expansion
  const handlePOCPress = (id: number) => {
    setSelectedPOC(selectedPOC === id ? null : id);
  };

  const filteredWeekYearTimeSheets = useMemo(() => {
    return mainTimeSheets.filter(
      (ts) => ts.week_number === selectedWeek && ts.year === selectedYear,
    );
  }, [mainTimeSheets, selectedWeek, selectedYear]);

  const filteredPOC = useMemo(() => {
    return filteredWeekYearTimeSheets.reduce((acc, curr) => {
      if (acc[curr.client_po]) {
        acc[curr.client_po] = [...acc[curr.client_po], curr];
      } else {
        acc[curr.client_po] = [curr];
      }
      return acc;
    }, {} as filterPoc);
  }, [filteredWeekYearTimeSheets]);

  const filteredResources = useMemo(() => {
    if (!selectedPOC || !filteredPOC[selectedPOC]) return [];

    return filteredPOC[selectedPOC].map((ts) => ts.resource_id);
  }, [filteredPOC, selectedResource, selectedPOC]);

  const selectedResourceTimeSheet = useMemo(() => {
    if (!selectedPOC || !selectedResource) return null;
    return filteredPOC[selectedPOC].find(
      (ts) => ts.resource_id === selectedResource,
    );
  }, [selectedResource, filteredPOC, selectedPOC]);

  console.log("SelectedResourceTimeSheet! : ", selectedResourceTimeSheet);

  console.log("FilteredWeekYearTimeSheets: ", filteredWeekYearTimeSheets);
  console.log("filterPOC: ", filteredPOC);

  const handleGetTimeSheet = async () => {
    try {
      // const res = await api.get();
      // console.log("TimeSheet Get Response: ", res);

      const [response1, response2] = await Promise.all([
        api.get(API_ROUTES.timesheets.all),
        api.get(API_ROUTES.purchaseOrders.all),
      ]);
      console.log("All TimeSheet Get Response: ", response1);
      console.log("TimeSheet Get Response: ", response1.data?.timesheets);
      console.log(
        "Resource TimeSheet Get Response: ",
        response1.data?.resource_names,
      );
      console.log("TimeSheet Purchase order Get Response: ", response2);
      setMainTimeSheets(response1.data?.timesheets);
      setResources(response1.data?.resource_names);
    } catch (error) {
      formatError(error);
      console.log("TimeSheet Get Response Error: ", formatError);
      // Alert.alert("Error!! ");
    }
  };

  useEffect(() => {
    handleGetTimeSheet();
  }, []);

  // Updating the status instantly from frontend for approve and reject:
  const updateTimesheetStatus = (timeSheetId: number, status: boolean) => {
    setMainTimeSheets((prev) =>
      prev.map((group) => ({
        ...group,
        timesheet: group.timesheet.map((row) =>
          row.id === timeSheetId ? { ...row, approve: status } : row,
        ),
      })),
    );
  };

  const openTimesheetRaiseQueryPopUp = () => {
    if (!selectedResource || !selectedResourceTimeSheet) return;

    setTimesheetRaiseQuery({
      resourceData: resources[selectedResource],
      weekTimesheet: selectedResourceTimeSheet,
      visible: true,
    });
  };

  return (
    <MainLayout>
      {/* Date/Week Selectors (Top Bar) */}
      <View className="flex-row justify-between mb-2 z-50">
        {/** Week Selector: */}

        <View
          className="bg-Primary justify-center px-2 w-[48%] relative  rounded-lg"
          // style={styles.weekWrap}
        >
          {/* <Pressable
            onPress={() => {
              setShowWeekList(!showWeekList);
              setShowYearList(false);
            }}
            className="bg-Primary rounded-lg p-3 flex-row justify-between items-center"
          >
            <Text className="text-white font-bold">{`Week ${selectedWeek}`}</Text>
            <MaterialIcons
              name={showWeekList ? "keyboard-arrow-up" : "keyboard-arrow-down"}
              color="white"
              size={20}
            />
          </Pressable> */}

          {/* {showWeekList && (
            <View
              className="absolute top-12 left-0 right-0 bg-white border border-Primary rounded-lg shadow-lg"
              style={{ height: 220, zIndex: 999, elevation: 999 }}
            >
              <ScrollView
                // className="py-2"
                showsVerticalScrollIndicator={false}
                nestedScrollEnabled
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={{
                  paddingVertical: 8,
                  maxHeight: 220,
                  backgroundColor: "white",
                }}
                // style={{ maxHeight: 220 }}
              >
                {weeks.map((week) => (
                  <Pressable
                    key={week}
                    onPress={() => {
                      setSelectedWeek(week);
                      setShowWeekList(false);
                    }}
                    className="p-3 border-b border-gray-100"
                  >
                    <Text className="text-Primary">{`Week ${week}`}</Text>
                  </Pressable>
                ))}
              </ScrollView>
            </View>
          )} */}
          <Dropdown
            mode="default"
            data={weekOptions}
            labelField="label"
            valueField="value"
            value={selectedWeek}
            onFocus={() => setIsWeekFocus(true)}
            onBlur={() => setIsWeekFocus(false)}
            placeholder={`Week ${selectedWeek}`}
            onChange={(item: any) => {
              setSelectedWeek(item.value);
              setIsWeekFocus(false);
            }}
            maxHeight={weekListHeight}
            itemTextStyle={{ color: colors.primary }}
            // style={{
            //   width: "48%",
            //   backgroundColor: "white",
            //   borderRadius: 8,
            //   paddingHorizontal: 12,
            //   paddingVertical: 10,
            // }}
            // containerStyle={{
            //   borderRadius: 8,
            //   borderWidth: 1,
            //   borderColor: colors.primary,
            //   // height: 300,
            //   // position: "absolute",
            //   // right: 6,
            //   // top: 190,
            // }}
            // selectedTextStyle={{
            //   color: "white",
            //   fontWeight: "700",
            // }}
            style={styles.weekField}
            selectedTextStyle={styles.weekSelectedText}
            placeholderStyle={styles.weekSelectedText}
            containerStyle={styles.weekListContainer}
            renderRightIcon={() => (
              <MaterialIcons
                name={isWeekFocus ? "keyboard-arrow-up" : "keyboard-arrow-down"}
                color={"white"}
                size={20}
              />
            )}
          />
        </View>

        {/** Year Selector */}

        <View className="w-[48%] relative">
          {/* <Pressable
            onPress={() => {
              setShowYearList(!showYearList);
              setShowWeekList(false);
            }}
            className="border border-Primary rounded-lg p-3 flex-row justify-between items-center bg-white"
          >
            <Text className="text-Primary font-bold">{selectedYear}</Text>
            <MaterialIcons
              name={showYearList ? "keyboard-arrow-up" : "keyboard-arrow-down"}
              color={colors.primary}
              size={20}
            />
          </Pressable> */}

          {/* {showYearList && (
            <View className="absolute top-12 left-0 right-0 bg-white border border-Primary rounded-lg z-50 shadow-lg">
              {/* {years.map((year) => (
                <TouchableOpacity
                  key={year}
                  onPress={() => {
                    setSelectedYear(year);
                    setShowYearList(false);
                  }}
                  className="p-3 border-b border-gray-100"
                >
                  <Text className="text-Primary">{year}</Text>
                </TouchableOpacity>
              ))} */}

          {/* <View>
                <Text>{`Year ${yearOptions}`}</Text>
              </View> */}

          {/* </View>
          )} */}

          <Dropdown
            mode="default"
            data={yearOptions}
            labelField={"label"}
            valueField={"value"}
            value={selectedYear}
            onFocus={() => setShowYearList(true)}
            onBlur={() => setShowYearList(false)}
            placeholder={`Year ${selectedYear}`}
            onChange={(item: any) => {
              setSelectedYear(item.value);
              setShowYearList(false);
            }}
            maxHeight={weekListHeight}
            itemTextStyle={{ color: colors.primary }}
            style={styles.yearField}
            selectedTextStyle={styles.yearSelectedText}
            placeholderStyle={styles.yearSelectedText}
            containerStyle={styles.yearListContainer}
            renderRightIcon={() => (
              <MaterialIcons
                name={
                  showYearList ? "keyboard-arrow-up" : "keyboard-arrow-down"
                }
                color={colors.primary}
                size={20}
              />
            )}
          />
        </View>
      </View>

      {/* Level 1 & 2 Combined: Inline Expansion List */}
      <ScrollView className="py-2" showsVerticalScrollIndicator={false}>
        {Object.keys(filteredPOC).map((poc, indx) => {
          const isExpanded = selectedPOC === Number(poc);
          // console.log("Item:", item);

          return (
            <View key={indx} className="mb-4">
              {/* POC Card - Background changes based on expansion */}
              <Pressable
                onPress={() => handlePOCPress(Number(poc))}
                className={`border border-Primary rounded-xl p-4 ${
                  isExpanded ? "bg-Primary" : "bg-white"
                }`}
              >
                <View className="flex-row justify-between items-start">
                  <View>
                    <Text
                      className={`${getSemiBoldPlatForm("bold")} text-lg ${
                        isExpanded ? "text-white" : "text-Primary"
                      }`}
                    >
                      POC#{String(poc).padStart(6, "0")}
                    </Text>
                    <Text
                      className={`${
                        isExpanded ? "text-white" : "text-Gray-dustGray"
                      } text-sm`}
                    >
                      90% Approved
                    </Text>
                  </View>
                  <View className="items-end">
                    <Text
                      className={`${
                        isExpanded ? "text-white" : "text-Gray-ashShadeGray"
                      } text-xs`}
                    >
                      Total Resources
                    </Text>
                    <Text
                      className={`${getSemiBoldPlatForm("bold")} text-3xl ${
                        isExpanded ? "text-white" : "text-Primary"
                      }`}
                    >
                      {String(filteredPOC[Number(poc)].length).padStart(2, "0")}
                    </Text>
                  </View>
                </View>
              </Pressable>

              {/* Level 2: Resource List - Appears below the specific POC card when clicked */}
              {isExpanded && (
                <View className="mt-2 bg-yellow-400. border border-Gray-neutralGray rounded-3xl px-2 py-2 ">
                  {filteredResources.map((res) => {
                    const resource = resources[res];

                    if (!resource) return null;

                    const url = resource?.[3];

                    return (
                      <Pressable
                        key={res}
                        onPress={() => {
                          setSelectedResource(res);
                          setIsModalVisible(true);
                        }}
                        className="flex-row items-center bg-white border border-Primary rounded-xl p-3 mb-2"
                      >
                        <Image
                          source={url ? { uri: url } : image.userImage}
                          className="w-12 h-12 rounded-lg bg-gray-200"
                        />
                        <View className="ml-3 flex-1">
                          <Text className="font-bold text-black-chineseBlack">
                            R#{String(res).padStart(6, "0")}
                          </Text>
                          <Text className="text-black-chineseBlack">
                            {resource[0]}
                          </Text>
                          <Text className="text-Gray-dustGray text-xs">
                            {resource[1]}
                          </Text>
                        </View>
                      </Pressable>
                    );
                  })}
                </View>
              )}
            </View>
          );
        })}
      </ScrollView>

      {/* Level 3: Timesheet Approval Popup */}
      <CustomModalPopUp
        visible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
      >
        {selectedResourceTimeSheet && (
          <TimesheetApprovalContent
            mainTimeSheets={selectedResourceTimeSheet}
            onStatusChange={updateTimesheetStatus}
            openResourceEscalation={openResourceEscalation}
            openTimesheetRaiseQuery={openTimesheetRaiseQueryPopUp}
          />
        )}
      </CustomModalPopUp>

      <Modal
        visible={!!resourceEscalateVisible?.visible}
        transparent
        animationType="slide"
      >
        <View
          className="flex-1 bg-black/40 justify-end items-center z-50"
          style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
        >
          {resourceEscalateVisible && (
            <ResourceEscalationPopup
              pocId={resourceEscalateVisible.pocId}
              resourceId={resourceEscalateVisible.resourceId}
              onDismiss={() => setResourceEscalateVisible(null)}
            />
          )}
        </View>
      </Modal>

      <Modal
        visible={timesheetRaiseQuery?.visible ?? false}
        transparent
        animationType="slide"
      >
        <View
          className="flex-1 bg-black/40 justify-end items-center z-50"
          style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
        >
          {timesheetRaiseQuery && (
            <TimesheetRaiseQueryPopup
              resourceData={timesheetRaiseQuery.resourceData}
              weekTimesheet={timesheetRaiseQuery.weekTimesheet}
              onDismiss={() => setTimesheetRaiseQuery(null)}
            />
          )}
        </View>
      </Modal>
    </MainLayout>
  );
};

export default Timesheet;

const styles = StyleSheet.create({
  weekWrap: {
    width: "48%",
    // ✅ ensures it draws above the ScrollView cards on Android
    zIndex: 999,
    elevation: 999,
  },

  weekField: {
    height: 45,
    borderRadius: 12,
    paddingHorizontal: 14,
    backgroundColor: colors.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  yearField: {
    height: 45,
    borderRadius: 12,
    paddingHorizontal: 14,
    backgroundColor: "white",
    borderColor: colors.primary,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  weekSelectedText: {
    color: "white",
    fontWeight: "700",
    fontSize: 18,
  },

  yearSelectedText: {
    color: colors.primary,
    fontWeight: "700",
    fontSize: 18,
  },

  // iconWrap: {
  //   height: "100%",
  //   justifyContent: "center",
  //   alignItems: "center",
  // },

  weekListContainer: {
    marginTop: 8, // ✅ list appears below the field (no absolute)
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.primary,
    overflow: "hidden",
    elevation: 12,
  },

  yearListContainer: {
    marginTop: 8, // ✅ list appears below the field (no absolute)
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.primary,
    overflow: "hidden",
    elevation: 12,
  },

  // itemRow: {
  //   paddingVertical: 18,
  //   paddingHorizontal: 16,
  //   backgroundColor: "white",
  // },

  // itemRowSelected: {
  //   backgroundColor: "#f2f2f2",
  // },

  itemText: {
    color: colors.primary,
    fontSize: 22,
    fontWeight: "500",
  },
});
