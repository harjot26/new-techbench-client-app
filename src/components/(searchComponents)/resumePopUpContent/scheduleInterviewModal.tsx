import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Platform,
  Alert,
} from "react-native";
import { MaterialIcons, Feather, AntDesign } from "@expo/vector-icons";
import { colors } from "@/src/constants/colors";
import { getBoldPlatForm, getRegularPlatForm } from "@/src/utils/platform";
import DateTimePicker from "@react-native-community/datetimepicker";
import formatError from "@/src/utils/formatError";
import api from "@/src/api/axios";
import { useFocusEffect } from "expo-router";
import { API_ROUTES } from "@/src/config/api-routes";
import { InterviewType } from "@/src/interface/search.interface";

export interface ScheduleInterviewModalProps {
  mode?: "schedule" | "re-schedule" | "next-round";
  resourceId: number;
  shortlistId: number;
  managerId: number;
  resourceEmail: string;
  interviewId?: number;
  managerName: string;
  onCreate: React.Dispatch<React.SetStateAction<InterviewType[]>>;
  onClose: () => void;
}

const ScheduleInterviewModal = ({
  mode = "schedule",
  resourceId,
  shortlistId,
  interviewId,
  managerId,
  resourceEmail,
  managerName,
  onCreate,
  onClose,
}: ScheduleInterviewModalProps) => {
  console.log("Resource Id:", resourceId);
  console.log("Shortlist Id:", shortlistId);
  console.log("Manager Id:", managerId);
  console.log("Resource Email:", resourceEmail);
  console.log("Manager Name:", managerName);
  console.log("Oncreate Id:", onCreate);

  const [loading, setLoading] = useState(false);
  const [subject] = useState(`Interview_${resourceId}`);
  const [interviewers, setInterviewers] = useState<string[]>([]);
  const [currentEmail, setCurrentEmail] = useState("");
  const [reason, setReason] = useState("");
  const [date, setDate] = useState(new Date());
  const [startTime, setStartTime] = useState(new Date());
  const [endTime, setEndTime] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [dateTimeSelectorMode, setDateTimeSelectorMode] = useState<
    "date" | "time"
  >("date");
  const [activeField, setActiveField] = useState<"date" | "start" | "end">(
    "date"
  );

  // Helper to format time strings consistently
  const formatTime = (time: Date) => {
    return time.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const onChange = (event: any, selectedValue?: Date) => {
    setShowPicker(false);
    if (selectedValue) {
      if (activeField === "date") setDate(selectedValue);
      if (activeField === "start") setStartTime(selectedValue);
      if (activeField === "end") setEndTime(selectedValue);
    }
  };

  const openPicker = (
    pickerMode: "date" | "time",
    field: "date" | "start" | "end"
  ) => {
    setDateTimeSelectorMode(pickerMode);
    setActiveField(field);
    setShowPicker(true);
  };

  const handleAddEmail = () => {
    if (currentEmail.trim() === "") return;

    setInterviewers([...interviewers, currentEmail.trim()]);
    setCurrentEmail("");
  };

  const handleRemoveEmail = (indexToRemove: number) => {
    setInterviewers(interviewers.filter((_, index) => index !== indexToRemove));
  };

  const handleCreateMeeting = useCallback(async () => {
    setLoading(true);

    const combineDateTime = (d: Date, t: Date) => {
      const dt = new Date(d);
      dt.setHours(t.getHours(), t.getMinutes(), t.getSeconds());
      return dt.toISOString();
    };

    const meetingData = {
      shortlist_id: shortlistId,
      resource_id: resourceId,
      //   subject: subject,
      manager_id: managerId,
      resource_email: resourceEmail,
      //   interview_date: date.toISOString().split("T")[0],
      start_date_time: combineDateTime(date, startTime),
      end_date_time: combineDateTime(date, endTime),
      add_interviewer: interviewers,
      description: reason,
    };

    try {
      const res = await api.post("/api/interviewschedule/", meetingData);
      console.log("Meeting Created:", res.data);

      const newInterview: InterviewType = res.data?.interview?.[0];

      Alert.alert("Success", "Interview has been scheduled successfully!");

      if (newInterview) {
        // Add the new interview into the original interview list
        onCreate((prev) => [...prev, newInterview]);
      }

      onClose();
    } catch (error: any) {
      formatError(error);
      console.log("Meeting Error:", error);
    } finally {
      setLoading(false);
    }
  }, [
    shortlistId,
    resourceId,
    managerId,
    resourceEmail,
    date,
    startTime,
    endTime,
    interviewers,
    reason,
  ]);

  const handleRescheduleMeeting = useCallback(async () => {
    setLoading(true);

    const combineDateTime = (d: Date, t: Date) => {
      const dt = new Date(d);
      dt.setHours(t.getHours(), t.getMinutes(), t.getSeconds());
      return dt.toISOString();
    };

    const meetingData = {
      shortlist_id: shortlistId,
      resource_id: resourceId,
      //   subject: subject,
      manager_id: managerId,
      resource_email: resourceEmail,
      interview_id: interviewId,
      //   interview_date: date.toISOString().split("T")[0],
      start_date_time: combineDateTime(date, startTime),
      end_date_time: combineDateTime(date, endTime),
      add_interviewer: interviewers,
      description: reason,
    };

    try {
      const res = await api.put(API_ROUTES.interviews.reshecule, meetingData);
      console.log("Reschedule Created:", res.data);

      const newinterview = res.data?.interview?.[0];

      if (newinterview) {
        onCreate((prev) => [...prev, newinterview]);
      }

      Alert.alert(
        "Success",
        "Reschedule Interview has been re-scheduled successfully!"
      );

      // Add the new interview into the original interview list
      // onCreate();

      onClose();
    } catch (error: any) {
      formatError(error);
      console.log("Meeting Error:", error);
    } finally {
      setLoading(false);
    }
  }, [
    shortlistId,
    resourceId,
    managerId,
    resourceEmail,
    date,
    startTime,
    endTime,
    interviewers,
    reason,
  ]);

  return (
    <View className="flex-1 bg-white p-2">
      <Text
        className={`text-center text-Primary ${getBoldPlatForm("medium")} text-lg mb-6`}
      >
        {mode === "schedule"
          ? "Schedule Interview"
          : mode === "re-schedule"
            ? "Re-Schedule Interview"
            : "Schedule Next Round"}
      </Text>

      <ScrollView showsVerticalScrollIndicator={false} className="gap-y-4">
        {/** Subject Section */}
        <View>
          <Text className="text-gray-700 font-bold mb-1">Subject</Text>
          <View className="flex-row items-center border border-gray-200 rounded-lg px-3 h-12 bg-gray-50">
            <MaterialIcons
              name="description"
              size={18}
              color={colors.primary}
            />
            <TextInput
              value={`Interview_${resourceId}`}
              className="flex-1 ml-2 text-gray-400"
              editable={false}
            />
          </View>
        </View>

        {/** Hiring Manager */}
        <View>
          <Text className="text-gray-700 font-bold mb-1">Hiring Manager</Text>
          <View className="flex-row items-center border border-gray-200 rounded-lg px-3 h-12 bg-gray-50">
            <Feather name="user" size={18} color={colors.primary} />
            <Text className="ml-2 text-gray-400">
              {managerName ? managerName : "Not Assigned"}
            </Text>
          </View>
        </View>

        {/** Date & Time */}
        <View>
          <Text className="text-gray-700 font-bold mb-1">Date & Time</Text>
          <TouchableOpacity
            className="flex-row items-center border border-gray-200 rounded-lg px-3 h-12 mb-2"
            onPress={() => openPicker("date", "date")}
          >
            {/* <TextInput placeholder="23/09/2026" className="flex-1" /> */}
            <Text className="flex-1 text-gray-700">
              {date.toLocaleDateString()}
            </Text>
            <MaterialIcons
              name="calendar-today"
              size={18}
              color={colors.primary}
            />
          </TouchableOpacity>
          <View className="flex-row justify-between">
            <TouchableOpacity
              className="w-[48%] flex-row items-center border border-gray-200 rounded-lg px-3 h-12"
              onPress={() => openPicker("time", "start")}
            >
              <Text className="flex-1 text-gray-700">
                {formatTime(startTime)}
              </Text>
              <Feather name="clock" size={18} color={colors.primary} />
            </TouchableOpacity>
            <TouchableOpacity
              className="w-[48%] flex-row items-center border border-gray-200 rounded-lg px-3 h-12"
              onPress={() => openPicker("time", "end")}
            >
              <Text className="flex-1 text-gray-700">
                {formatTime(endTime)}
              </Text>
              <Feather name="clock" size={18} color={colors.primary} />
            </TouchableOpacity>
          </View>
        </View>

        {showPicker && (
          <DateTimePicker
            // Set the picker's initial value based on what we are editing
            value={
              activeField === "date"
                ? date
                : activeField === "start"
                  ? startTime
                  : endTime
            }
            mode={dateTimeSelectorMode}
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={onChange}
          />
        )}

        {/** Add Interview (Email) */}
        <View>
          <Text className="text-gray-700 font-bold mb-1">Add Interview</Text>
          <View className="flex-row items-center border border-gray-200 rounded-lg px-3 h-12">
            <Feather name="user" size={18} color={colors.primary} />
            <TextInput
              placeholder="aakesh@thinsil.com"
              className="flex-1 ml-2"
              value={currentEmail}
              //   onChange={(e: any) => setEmail(e)}
              onChangeText={setCurrentEmail}
            />

            <TouchableOpacity onPress={handleAddEmail}>
              <Feather name="plus-circle" size={24} color={colors.primary} />
            </TouchableOpacity>
          </View>

          <View className="flex-row flex-wrap gap-2 mt-2">
            {interviewers.map((emailItem, index) => (
              <View
                key={index}
                className="flex-row items-center bg-blue-100 px-3 py-1 rounded-full"
              >
                <Text className="text-Primary mr-2 text-xs">{emailItem}</Text>
                <TouchableOpacity onPress={() => handleRemoveEmail(index)}>
                  <AntDesign name="close" size={14} color={colors.primary} />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>

        {/** Reason */}
        <View>
          <Text className="text-gray-700 font-bold mb-1">Reason</Text>
          <View className="flex-row items-start border border-gray-200 rounded-lg px-3 py-2 h-24">
            <MaterialIcons
              name="chat-bubble-outline"
              size={18}
              color={colors.primary}
              style={{ marginTop: 4 }}
            />
            <TextInput
              placeholder="Add Note For This Meeting"
              multiline
              className="flex-1 ml-2 text-sm"
              textAlignVertical="top"
              value={reason}
              //   onChange={(e: any) => setReason(e)}
              onChangeText={setReason}
            />
          </View>
        </View>

        <TouchableOpacity
          onPress={
            mode === "re-schedule"
              ? handleRescheduleMeeting
              : handleCreateMeeting
          }
          //   className="bg-Primary h-14 rounded-xl items-center justify-center mt-4"
          className={`bg-Primary h-14 rounded-xl items-center justify-center mt-4 ${loading ? "opacity-70" : ""}`}
          disabled={loading}
        >
          <Text className="text-white font-bold text-base">
            {loading
              ? "Creating..."
              : mode === "schedule"
                ? "Create Meeting"
                : mode === "re-schedule"
                  ? "Re-Schedule Meeting"
                  : mode === "next-round"
                    ? "Schedule Next Round"
                    : ""}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default ScheduleInterviewModal;
