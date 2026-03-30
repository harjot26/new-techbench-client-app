import api from "@/src/api/axios";
import { API_ROUTES } from "@/src/config/api-routes";
import { colors } from "@/src/constants/colors";
import { clientMainTimesheetsType } from "@/src/interface/search.interface";
import formatError from "@/src/utils/formatError";
import { Feather } from "@expo/vector-icons";
import { format } from "date-fns";
import { useEffect, useState } from "react";
import { Alert, Modal, Pressable, ScrollView, Text, View } from "react-native";
import CustomModalPopUp from "../globalComponents/customModalPopUp";
import RejectPopUp from "./rejectPopUp";
import ResourceEscalationPopup from "./resourceEscalationPopUp";
import RaiseQueryPopup from "./raiseQueryPopu";

const TimesheetApprovalContent = ({
  mainTimeSheets,
  onReject,
  onStatusChange,
  openResourceEscalation,
  openTimesheetRaiseQuery,
}: {
  mainTimeSheets: clientMainTimesheetsType;
  onReject?: (resourceId: number, timesheetId: number) => void;
  onStatusChange?: (timeSheetId: number, status: boolean) => void;
  openResourceEscalation?: (pocId: number, resourceId: number) => void;
  openTimesheetRaiseQuery: () => void;
}) => {
  console.log("mainTimeSheets", mainTimeSheets);

  const [note, setNote] = useState("");
  const [rejectVisible, setRejectVisible] = useState<number | null>(null);
  const [resourceEscalateVisible, setResourceEscalateVisible] = useState(false);
  const [weekTimeSheets, setWeekTimeSheets] = useState(mainTimeSheets);

  useEffect(() => {
    setWeekTimeSheets(mainTimeSheets);
  }, [mainTimeSheets]);

  const handleApprovedAndReject = async (
    id: number,
    status: boolean,
    clientNote?: string,
  ) => {
    try {
      const payLoad = {
        id: [id],
        approve: status,
        client_note: clientNote ?? note,
      };
      const res = await api.put(API_ROUTES.timesheets.put, payLoad);
      setWeekTimeSheets((prev) => ({
        ...prev,
        timesheet: prev.timesheet.map((row) =>
          row.id === id ? { ...row, approve: status } : row,
        ),
      }));
      onStatusChange?.(id, status);

      console.log("Approved and Reject Put Method: ", res);
      Alert.alert(status ? "Approved" : "Rejected");
    } catch (error) {
      formatError(error);
      console.log("ApproveAndRejectError: ", formatError);
    }
  };

  return (
    <>
      <View className="flex-row items-center mb-4">
        <Feather name="calendar" size={24} color={colors.primary} />
        <View className="ml-2">
          <Text className="font-bold text-lg">
            {format(weekTimeSheets.created_at, "dd-MM-yyyy")}
          </Text>
          <Text className="text-Gray-dustGray text-xs">
            Timesheet Created Date
          </Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="max-h-[80vh]">
        {weekTimeSheets.timesheet.map((ts, index) => {
          return (
            <View
              key={index}
              className="flex-row justify-between items-center border border-gray-200 rounded-xl p-3 mb-3"
            >
              <View className={` flex-row justify-between `}>
                <View className="flex-1">
                  <Text className="font-bold text-black-chineseBlack">
                    {format(ts.date, "dd-MM-yyyy")}
                  </Text>
                  <Text className="text-xs text-Gray-dustGray">
                    Worked Date
                  </Text>

                  <Text className="font-bold mt-1">
                    {String(ts.hours).padStart(2, "0")}
                  </Text>
                  <Text className="text-xs text-Gray-dustGray">
                    Worked Hours
                  </Text>
                </View>

                <View className="flex-1 items-center">
                  <Text className="font-bold text-black-chineseBlack">
                    {format(ts.date, "EEEE")}
                  </Text>
                  <Text className="text-xs text-Gray-dustGray">Worked Day</Text>
                </View>

                {ts.approve === true ? (
                  <View className="gap-2">
                    <Pressable
                      className="border border-Primary bg-Primary rounded-md px-4 py-1.5"
                      // onPress={() => {
                      //   handleApprovedAndReject(ts.id, true);
                      // }}
                      disabled={true}
                    >
                      <Text className="text-white text-xs font-bold">
                        Approved
                      </Text>
                    </Pressable>

                    <Pressable
                      className="border border-Primary rounded-md px-4 py-1.5"
                      // onPress={() => {
                      //   handleApprovedAndReject(ts.id, false);
                      // }}
                      onPress={() => {
                        // handleApprovedAndReject(ts.id, false);
                        // onReject?.(ts.id, ts.resource_id);
                        setRejectVisible(ts.id);
                      }}
                    >
                      <Text className="text-Primary text-xs font-bold">
                        Reject
                      </Text>
                    </Pressable>
                  </View>
                ) : ts.approve === false ? (
                  <View className="gap-2">
                    <Pressable
                      className="border border-Primary rounded-md px-4 py-1.5"
                      onPress={() => {
                        handleApprovedAndReject(ts.id, true);
                      }}
                    >
                      <Text className="text-Primary text-xs font-bold">
                        Approve
                      </Text>
                    </Pressable>

                    <Pressable
                      className="border border-Primary bg-Primary rounded-md px-4 py-1.5"
                      // onPress={() => {
                      //   handleApprovedAndReject(ts.id, false);
                      // }}
                      disabled={true}
                    >
                      <Text className="text-white text-xs font-bold">
                        Rejected
                      </Text>
                    </Pressable>
                  </View>
                ) : (
                  <View className="gap-2">
                    <Pressable
                      className="border border-Primary rounded-md px-4 py-1.5"
                      onPress={() => {
                        handleApprovedAndReject(ts.id, true);
                      }}
                    >
                      <Text className="text-Primary text-xs font-bold">
                        Approve
                      </Text>
                    </Pressable>
                    <Pressable
                      className="border border-Primary rounded-md px-4 py-1.5"
                      onPress={() => {
                        // handleApprovedAndReject(ts.id, false);
                        // onReject?.(ts.id, ts.resource_id);
                        setRejectVisible(ts.id);
                      }}
                    >
                      <Text className="text-Primary text-xs font-bold">
                        Reject
                      </Text>
                    </Pressable>
                  </View>
                )}
              </View>

              <CustomModalPopUp
                visible={rejectVisible === ts.id}
                onClose={() => setRejectVisible(null)}
              >
                <RejectPopUp
                  resourceId={mainTimeSheets.resource_id}
                  id={ts.id}
                  onConfirm={(reason) =>
                    handleApprovedAndReject(ts.id, false, reason)
                  }
                  onDismiss={() => setRejectVisible(null)}
                />
              </CustomModalPopUp>
            </View>
          );
        })}
      </ScrollView>

      {/* <Modal
        visible={resourceEscalateVisible}
        transparent
        animationType="slide"
      >
        <View
          className="flex-1 bg-black/40 justify-end items-center z-50"
          style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
        >
          <ResourceEscalationPopup
            pocId={mainTimeSheets.client_po}
            resourceId={mainTimeSheets.resource_id}
            onDismiss={() => setResourceEscalateVisible(false)}
          />
        </View>
      </Modal> */}

      {/* Bulk Action Buttons */}
      <View className="gap-2 mt-4">
        <Pressable className="bg-Primary rounded-lg py-3 items-center">
          <Text className="text-white font-bold">Approve All</Text>
        </Pressable>
        <Pressable className="border border-Primary rounded-lg py-3 items-center">
          <Text className="text-Primary font-bold">Reject All</Text>
        </Pressable>
      </View>

      <View className="gap-2 flex-row w-full mt-4">
        <Pressable
          className="bg-white border border-Primary rounded-lg py-3 items-center w-[49%]"
          // onPress={() => {
          //   setResourceEscalateVisible(true);
          //   console.log("Button Pressed");
          // }}

          onPress={() =>
            openResourceEscalation?.(
              mainTimeSheets.client_po,
              mainTimeSheets.resource_id,
            )
          }
        >
          <Text className="text-Primary font-bold">Resource Escalation</Text>
        </Pressable>
        <Pressable
          className="border border-Primary rounded-lg py-3 items-center w-[49%]"
          onPress={() => {
            openTimesheetRaiseQuery();
            console.log(
              "Opening the Raise Pop up !!: ",
              openTimesheetRaiseQuery,
            );
          }}
        >
          <Text className="text-Primary font-bold">Raise Query</Text>
        </Pressable>
      </View>
    </>
  );
};

export default TimesheetApprovalContent;
