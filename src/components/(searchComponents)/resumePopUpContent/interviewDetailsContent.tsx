import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  Linking,
} from "react-native";
import { MaterialIcons, Feather, AntDesign } from "@expo/vector-icons";
import { colors } from "@/src/constants/colors";
import { router, useFocusEffect } from "expo-router";
import api from "@/src/api/axios";
import { InterviewType } from "../../../interface/search.interface";
import formatError from "@/src/utils/formatError";
import CancelMeeting from "./cancelMeeting";
import CustomModalPopUp from "../../globalComponents/customModalPopUp";
import ScheduleInterviewModal, {
  ScheduleInterviewModalProps,
} from "./scheduleInterviewModal";
import AddRatingPopup, { AddRatingPopupProps } from "./addRatingPopup";
import { isFuture, isWithinInterval } from "date-fns";

interface interviewDetailsProp {
  resourceId: number;
  interviews: InterviewType[];
  managerName: string;
  shortlistId: number;
  managerId: number;
  resourceEmail: string;
  onInterviewCreate: React.Dispatch<React.SetStateAction<InterviewType[]>>;
}

export const renderingComponentStatusBased = (
  interview?: InterviewType,
):
  | "infutue"
  | "on-going"
  | "cancelled"
  | "rated"
  | "unrated"
  | "didnotjoin"
  | "no-interview" => {
  if (!interview?.id) return "no-interview";

  // Finding Cancelled Interviews
  if (interview?.cancelled == true) {
    return "cancelled";
  }
  // Finding Future Interviews
  if (isFuture(new Date(interview?.start_date_time))) {
    return "infutue";
  }

  if (
    isWithinInterval(new Date(), {
      start: new Date(interview.start_date_time),
      end: new Date(interview.end_date_time),
    })
  ) {
    return "on-going";
  }

  if (interview.rating) {
    return "rated";
  }

  if (
    (interview.client_joined || interview.resource_joined) &&
    !(interview.client_joined && interview.resource_joined)
  ) {
    return "didnotjoin";
  }

  if (!interview.rating) {
    return "unrated";
  }

  return "no-interview";
};

const InterviewDetailsContent = ({
  resourceId,
  interviews,
  shortlistId,
  managerId,
  resourceEmail,
  managerName,
  onInterviewCreate,
}: interviewDetailsProp) => {
  const [cancelModalOpen, setCancelModalOpen] = useState(false);

  const [openScheduleInterviewPopup, setOpenScheduleInterviewPopup] =
    useState<ScheduleInterviewModalProps | null>(null);

  const [openAddRatingPopup, setOpenAddRatingPopup] =
    useState<AddRatingPopupProps | null>(null);

  const lastInterview = interviews?.sort((a, b) => b.id - a.id)?.at(0);

  const lastInterviewStatus = renderingComponentStatusBased(lastInterview);
  console.log("🔥 🔥 lastInterviewStatus:", lastInterviewStatus);
  // Helper date and time function:
  const formatDateString = (dateString: string | undefined) => {
    if (!dateString) return "Date not set";
    return new Date(dateString).toDateString();
  };

  const formatTimeString = (timeString: string | undefined) => {
    if (!timeString) return "-- : --";
    return new Date(timeString).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleJoinMeeting = async () => {
    // Getting the key
    const url = lastInterview?.meeting_link;
    console.log("Meeting URL: ", url);

    // checking if the key exists
    if (!url) {
      Alert.alert("Error", "No meeting link found for this interview.");
      return;
    }

    // Opening the door:
    try {
      const supported = await Linking.canOpenURL(url);

      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert(
          "Error",
          "Your device doesn't know how to open this link: " + url,
        );
      }

      console.log("Meeting Link: ", supported);
    } catch (error) {
      formatError(error);
      console.log("Meeting Joining Error", formatError);
    }
  };

  if (!lastInterview)
    return <Text className="p-4 text-center">Loading...</Text>;

  return (
    <>
      <ScrollView showsVerticalScrollIndicator={false} className="px-1">
        <View className="gap-y-6">
          {/* Subject */}
          <View className="flex-row items-center border-b border-gray-100 pb-3">
            <Text className="w-1/3 text-gray-800 font-bold">Subject</Text>
            <AntDesign name="edit" size={16} color="#9CA3AF" />
            <Text className="ml-2 text-gray-400">
              Interview- #R000{lastInterview?.resource_id}
            </Text>
          </View>

          {/* Hiring Manager */}
          <View className="flex-row items-center border-b border-gray-100 pb-3">
            <Text className="w-1/3 text-gray-800 font-bold">
              Hiring Manager
            </Text>
            <Feather name="user" size={16} color="#9CA3AF" />
            <Text className="ml-2 text-gray-400">{managerName}</Text>
          </View>

          {/* Date & Time */}
          <View className="flex-row items-center border-b border-gray-100 pb-3">
            <Text className="w-1/3 text-gray-800 font-bold">Date & Time</Text>
            <MaterialIcons
              name="calendar-today"
              size={16}
              color={colors.primary}
            />
            <Text className="ml-2 text-black">
              {formatDateString(lastInterview.start_date_time)}
            </Text>
          </View>

          {/* Time Interval Row */}
          <View className="flex-row items-center pl-[33%]">
            <Feather name="clock" size={16} color={colors.primary} />
            <Text className="ml-2 text-black font-medium">
              {formatTimeString(lastInterview.start_date_time)}
            </Text>
            <MaterialIcons
              name="arrow-forward"
              size={16}
              color={colors.primary}
              className="mx-3"
            />
            <Feather name="clock" size={16} color={colors.primary} />
            <Text className="ml-2 text-black font-medium">
              {formatTimeString(lastInterview.end_date_time)}
            </Text>
          </View>

          {/* Add Interview Emails */}
          <View className="flex-row items-start border-b border-gray-100 pb-3">
            <Text className="w-1/3 text-gray-800 font-bold">Add Interview</Text>
            <Feather
              name="user"
              size={16}
              color="#9CA3AF"
              style={{ marginTop: 2 }}
            />
            <View className="ml-2">
              <Text className="text-gray-400">
                {lastInterview?.add_interviewer.join("\n")}
              </Text>
              {/* <Text className="text-gray-400">lesliealexander@thinsil.com</Text> */}
            </View>
          </View>

          {/* Note */}
          <View className="flex-row items-start border-b border-gray-100 pb-3">
            <Text className="w-1/3 text-gray-800 font-bold">Note</Text>
            <MaterialIcons
              name="chat-bubble-outline"
              size={16}
              color="#9CA3AF"
              style={{ marginTop: 2 }}
            />
            <Text className="ml-2 flex-1 text-gray-400 text-xs leading-4">
              {/* Check with your Laptop internet connection and be prepared for the
            interview. Please Join on Time. */}
              {lastInterview?.description}
            </Text>
          </View>

          {/* HANDLE POSSIBLE SCENARIOS FOR INTERVIEW LIFE CYCLE */}

          {/* Action Buttons */}
          <View className="flex-row justify-between mt-8 mb-4">
            {lastInterviewStatus == "infutue" ? (
              <>
                <TouchableOpacity
                  className="w-[48%] border border-Primary h-12 rounded-lg items-center justify-center"
                  onPress={() => setCancelModalOpen(true)}
                >
                  <Text className="text-Primary font-bold">Cancel Meeting</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  className="w-[48%] bg-Primary h-12 rounded-lg items-center justify-center shadow-md"
                  onPress={handleJoinMeeting}
                >
                  <Text className="text-white font-bold">Join Meeting</Text>
                </TouchableOpacity>
              </>
            ) : lastInterviewStatus === "on-going" ? (
              <>
                <TouchableOpacity
                  className="w-[48%] bg-Primary h-12 rounded-lg items-center justify-center shadow-md"
                  onPress={handleJoinMeeting}
                >
                  <Text className="text-white font-bold">Join Meeting</Text>
                </TouchableOpacity>
              </>
            ) : lastInterviewStatus === "cancelled" ? (
              <>
                <TouchableOpacity
                  className="w-[48%] border border-Primary h-12 rounded-lg items-center justify-center"
                  onPress={() =>
                    setOpenScheduleInterviewPopup({
                      mode: "schedule",
                      interviewId: lastInterview.id,
                      resourceId: resourceId,
                      shortlistId: shortlistId,
                      managerId: managerId,
                      managerName: managerName,
                      resourceEmail: resourceEmail,
                      onClose: () => setOpenScheduleInterviewPopup(null),
                      onCreate: onInterviewCreate,
                    })
                  }
                >
                  <Text className="text-Primary font-bold">
                    Schedule Meeting
                  </Text>
                </TouchableOpacity>
              </>
            ) : lastInterviewStatus === "rated" ? (
              <>
                <TouchableOpacity
                  className="w-[48%] border border-Primary h-12 rounded-lg items-center justify-center"
                  onPress={() =>
                    setOpenScheduleInterviewPopup({
                      mode: "next-round",
                      resourceId: resourceId,
                      shortlistId: shortlistId,
                      managerId: managerId,
                      managerName: managerName,
                      resourceEmail: resourceEmail,
                      onClose: () => setOpenScheduleInterviewPopup(null),
                      onCreate: onInterviewCreate,
                    })
                  }
                >
                  <Text className="text-Primary font-bold">Next Round</Text>
                </TouchableOpacity>
              </>
            ) : lastInterviewStatus === "didnotjoin" ? (
              <>
                <TouchableOpacity
                  className="w-[48%] border border-Primary h-12 rounded-lg items-center justify-center"
                  onPress={() =>
                    setOpenScheduleInterviewPopup({
                      mode: "re-schedule",
                      interviewId: lastInterview.id,
                      resourceId: resourceId,
                      shortlistId: shortlistId,
                      managerId: managerId,
                      managerName: managerName,
                      resourceEmail: resourceEmail,
                      onClose: () => setOpenScheduleInterviewPopup(null),
                      onCreate: onInterviewCreate,
                    })
                  }
                >
                  <Text className="text-Primary font-bold">
                    Re schedule intev
                  </Text>
                </TouchableOpacity>
              </>
            ) : (
              lastInterviewStatus === "unrated" && (
                <>
                  <TouchableOpacity
                    className="w-[48%] border border-Primary h-12 rounded-lg items-center justify-center"
                    onPress={() =>
                      setOpenAddRatingPopup({
                        interviewId: lastInterview.id,
                        resourceId: resourceId,
                        shortlistId: shortlistId,
                        managerId: managerId,
                        managerName: managerName,
                        resourceEmail: resourceEmail,
                        onClose: () => setOpenAddRatingPopup(null),
                        onCreate: onInterviewCreate,
                      })
                    }
                  >
                    <Text className="text-Primary font-bold">Add rating</Text>
                  </TouchableOpacity>
                </>
              )
            )}
            {/* IF THE INTERVIEW IS IN FUTURE OR GOING ON */}

            {/* IF THE INERVIEW IS CANCELLED */}

            {/* IF INTERVIEW IS PAST */}

            {/* UNRATED */}

            {/* RATED */}

            {/* DIDN'T JOIN */}
          </View>
        </View>
      </ScrollView>

      {/* Opening Cancel Interview Popup */}

      <CustomModalPopUp
        visible={cancelModalOpen}
        onClose={() => setCancelModalOpen(false)}
      >
        <CancelMeeting
          resourceId={resourceId}
          resourceEmail={resourceEmail}
          shortlistId={shortlistId}
          interviewId={lastInterview.id}
          managerId={managerId}
          managerName={managerName}
          onCreate={onInterviewCreate}
          onClose={() => setCancelModalOpen(false)}
        />
      </CustomModalPopUp>

      {/* Opening Schedule Interview Popup */}

      <CustomModalPopUp
        visible={!!openScheduleInterviewPopup}
        onClose={() => setOpenScheduleInterviewPopup(null)}
      >
        {openScheduleInterviewPopup && (
          <ScheduleInterviewModal {...openScheduleInterviewPopup} />
        )}
      </CustomModalPopUp>

      {/* Opening Add rating Interview Popup */}

      <CustomModalPopUp
        visible={!!openAddRatingPopup}
        onClose={() => setOpenAddRatingPopup(null)}
      >
        {openAddRatingPopup && <AddRatingPopup {...openAddRatingPopup} />}
      </CustomModalPopUp>
    </>
  );
};

export default InterviewDetailsContent;
