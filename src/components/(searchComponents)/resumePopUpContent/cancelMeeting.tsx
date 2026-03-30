import { View, Text, Alert, TextInput } from "react-native";
import React, { useState } from "react";
import CustomButton from "../../globalComponents/customButton";
// import { TextInput } from "react-native-gesture-handler";
import { colors } from "@/src/constants/colors";
import { MaterialIcons } from "@expo/vector-icons";
import api from "@/src/api/axios";
import formatError from "@/src/utils/formatError";
import { getBoldPlatForm } from "@/src/utils/platform";
import ScheduleInterviewModal from "./scheduleInterviewModal";
import { InterviewType } from "@/src/interface/search.interface";
import CustomModalPopUp from "../../globalComponents/customModalPopUp";

interface cancelMettingProps {
  resourceId: number;
  interviewId: number;
  shortlistId: number;
  managerId: number;
  resourceEmail: string;
  managerName: string;
  onCreate: React.Dispatch<React.SetStateAction<InterviewType[]>>;
  onClose: () => void;
}

const CancelMeeting = ({
  resourceId,
  interviewId,
  shortlistId,
  managerId,
  resourceEmail,
  managerName,
  onCreate,
  onClose,
}: cancelMettingProps) => {
  console.log("Resource Id on cancel meeting pop up: ", resourceId);
  console.log("Interview Id on cancel meeting pop up: ", interviewId);

  const [cancelReason, setCancelReason] = useState("");
  const [loading, setLoading] = useState(false);
  const [openRescheduleModal, setOpenRescheduleModal] = useState(false);

  const handleCancelMeeting = async () => {
    if (!cancelReason.trim()) {
      Alert.alert("Required", "Please provide a reason for cancelling.");
      return;
    }

    setLoading(true);

    const sendingCancelMeetingData = {
      interview_id: interviewId,
      reason: cancelReason,
      cancelled: true,
    };

    console.log("Cancel Meeting Sending Data: ", sendingCancelMeetingData);

    try {
      const res = await api.put(
        "/api/interviewschedule/",
        sendingCancelMeetingData
      );
      console.log("Cancelled Meeting Data: ", res.data);
      Alert.alert("Success", "Meeting has been cancelled.");

      const interviewData: InterviewType = res?.data ?? null;

      //   Edit the existing interview status as cancelled ytrue.
      if (interviewData) {
        onCreate((prev) =>
          prev.map((int) => {
            if (int.id === interviewId) {
              return {
                ...int,
                cancelled: interviewData.cancelled,
                cancelled_by: interviewData.cancelled_by,
                cancelled_time: interviewData.cancelled_time,
                reason: cancelReason,
              };
            }
            return int;
          })
        );
      }

      onClose();
    } catch (error) {
      formatError(error);
      console.log("Error on Meeting Cancelled!: ", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className={`gap-4`}>
      <Text
        className={`text-center text-Primary ${getBoldPlatForm("medium")} text-base`}
      >
        Cancel Interview Details
      </Text>
      <View className={`flex flex-row items-center justify-evenly`}>
        <View className={`w-[25%]`}>
          <Text className="text-gray-700 font-bold mb-1">Resource ID</Text>
        </View>
        <View className="flex-row items-center border border-gray-200 rounded-lg px-3 h-12 bg-gray-50 w-[75%]">
          <MaterialIcons name="description" size={18} color={colors.primary} />
          <TextInput
            value={`Interview_${resourceId}`}
            className="flex-1 ml-2 text-gray-400"
            editable={false}
          />
        </View>
      </View>
      {/** Reason for cancelling Interview */}
      <View className={`flex flex-row items-center justify-evenly`}>
        <View className={`w-[25%]`}>
          <Text className="text-gray-700 font-bold mb-1 ">Reason</Text>
        </View>
        <View className="flex-row items-start border border-gray-200 rounded-lg px-3 py-2 h-24 w-[75%]">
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
            value={cancelReason}
            //   onChange={(e: any) => setReason(e)}
            onChangeText={setCancelReason}
          />
        </View>
      </View>

      <View className={" gap-2"}>
        <CustomButton
          title="Re-schedule Interview"
          containerClassName="bg-white border border-Primary"
          textClassName="text-Primary"
          onPress={() => {
            setOpenRescheduleModal(true);
            console.log("openeifevbwb");
          }}
        />
        {/* <CustomButton
          title="Go Back"
          onPress={onClose} // <--- Simply closes the popup
          containerClassName="bg-white border border-Primary flex-1"
          textClassName="text-Primary"
        /> */}

        <CustomButton
          title="Cancel Interview"
          containerClassName=""
          onPress={handleCancelMeeting}
        />
      </View>

      <CustomModalPopUp
        visible={openRescheduleModal}
        onClose={() => setOpenRescheduleModal(false)}
      >
        <ScheduleInterviewModal
          mode="re-schedule"
          resourceId={resourceId}
          managerId={managerId}
          managerName={managerName}
          resourceEmail={resourceEmail}
          shortlistId={shortlistId}
          interviewId={interviewId}
          onClose={() => {
            setOpenRescheduleModal(false);
            onClose();
          }}
          onCreate={onCreate}
        />
      </CustomModalPopUp>
      {/* {openRescheduleModal && (
        // <Text>HElowirhrwiewiu</Text>
      )} */}
    </View>
  );
};

export default CancelMeeting;
