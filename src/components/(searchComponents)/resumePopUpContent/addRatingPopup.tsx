import {
  View,
  Text,
  TouchableOpacity,
  Pressable,
  TextInput,
} from "react-native";
import React, { useState } from "react";
import { InterviewType } from "@/src/interface/search.interface";
// import { ScrollView, TextInput } from "react-native-gesture-handler";
import { AntDesign, Feather, MaterialIcons } from "@expo/vector-icons";
import { colors } from "@/src/constants/colors";
import { getBoldPlatForm, getRegularPlatForm } from "@/src/utils/platform";
import CustomButton from "../../globalComponents/customButton";
import api from "@/src/api/axios";
import formatError from "@/src/utils/formatError";
import { API_ROUTES } from "@/src/config/api-routes";
export interface AddRatingPopupProps {
  resourceId: number;
  interviewId: number;
  shortlistId: number;
  managerId: number;
  resourceEmail: string;
  managerName: string;
  onCreate: React.Dispatch<React.SetStateAction<InterviewType[]>>;
  onClose: () => void;
}
const AddRatingPopup = ({
  resourceId,
  interviewId,
  shortlistId,
  managerId,
  resourceEmail,
  managerName,
  onCreate,
  onClose,
}: AddRatingPopupProps) => {
  const [feedback, setFeedBack] = useState("");
  const [addRating, setAddRating] = useState("");
  const [wantToReschedule, setWantToReschedule] = useState(false);
  const [clientDidntJoin, setClientDidntJoin] = useState(false);
  const [resourceDidntJoin, setResourceDidntJoin] = useState(false);

  const handleAddRating = async () => {
    const isAnyonedidnotjoin = clientDidntJoin || resourceDidntJoin;

    // Need to do validation for for rating and review if everyone joind

    try {
      const res = await api.post(API_ROUTES.interviews.addRating(interviewId), {
        client_joined: clientDidntJoin,
        resourceDidntJoin: resourceDidntJoin,
        rating: isAnyonedidnotjoin ? null : parseInt(addRating) || 1,
        comment: isAnyonedidnotjoin ? null : feedback,
      });
      console.log("Rating response: ", res?.data);

      onCreate((prev) =>
        prev.map((int) => {
          if (int.id === interviewId) {
            return {
              ...int,
              client_joined: !clientDidntJoin,
              resource_joined: !resourceDidntJoin,
              rating: isAnyonedidnotjoin ? null : parseInt(addRating) || 1,
              comment: isAnyonedidnotjoin ? null : feedback,
            };
          }
          return int;
        })
      );
      onClose();
    } catch (error) {
      formatError(error);
      console.log("Rating Error: ", error);
    }
  };

  return (
    <View>
      <Text
        className={`text-lg text-center text-Primary mb-4 ${getBoldPlatForm("medium")}`}
      >
        Add Rating
      </Text>
      {/** CheckBox of Client Didn't Join */}
      <Pressable
        className={`flex flex-row gap-2 items-center`}
        onPress={() => setClientDidntJoin(!clientDidntJoin)}
      >
        <View
          className={`w-6 h-16 rounded-md border ${clientDidntJoin ? "border-Primary" : "border-Gray-mediumQuickSilver"} items-center justify-center `}
        >
          {clientDidntJoin && <Feather name="check" size={16} color="white" />}
        </View>
        <Text className={`text-base text-black-black ${getRegularPlatForm}`}>
          Client Didn't Join
        </Text>
      </Pressable>

      {/** CheckBox of Resource Didn't Join */}
      <Pressable
        className={`flex flex-row gap-2 items-center`}
        onPress={() => setResourceDidntJoin(!resourceDidntJoin)}
      >
        <View
          className={`w-6 h-16 rounded-md border ${resourceDidntJoin ? "border-Primary" : "border-Gray-mediumQuickSilver"} items-center justify-center `}
        >
          {resourceDidntJoin && (
            <Feather name="check" size={16} color="white" />
          )}
        </View>
        <Text className={`text-base text-black-black ${getRegularPlatForm}`}>
          Resource Didn't Join
        </Text>
      </Pressable>

      {/** Resource Id Section */}
      <View>
        <Text className="text-gray-700 font-bold mb-1">Subject</Text>
        <View className="flex-row items-center border border-gray-200 rounded-lg px-3 h-12 bg-gray-50">
          <MaterialIcons name="description" size={18} color={colors.primary} />
          <TextInput
            value={`Interview_${resourceId}`}
            className="flex-1 ml-2 text-gray-400"
            editable={false}
          />
        </View>
      </View>

      {/** Add Rating Input Field */}
      <View>
        <Text className="text-gray-700 font-bold mb-1">Rating</Text>
        <View className="flex-row items-center border border-gray-200 rounded-lg px-3 h-12">
          <AntDesign name="star" size={18} color={colors.primary} />
          <TextInput
            placeholder="Enter Rating"
            className="flex-1 ml-2"
            value={addRating}
            //   onChange={(e: any) => setEmail(e)}
            onChangeText={setAddRating}
          />
        </View>
      </View>

      {/** FeedBack Section */}
      <View>
        <Text className="text-gray-700 font-bold mb-1">Add Interview</Text>
        <View className="flex-row items-center border border-gray-200 rounded-lg px-3 h-12">
          <MaterialIcons
            name="chat-bubble-outline"
            size={18}
            color={colors.primary}
          />
          <TextInput
            placeholder="aakesh@thinsil.com"
            className="flex-1 ml-2"
            value={feedback}
            //   onChange={(e: any) => setEmail(e)}
            onChangeText={setFeedBack}
            textAlignVertical="top"
          />
        </View>
      </View>

      {/** CheckBox for Re-Schedule */}
      <Pressable
        className={`flex flex-row gap-2 items-center`}
        onPress={() => setWantToReschedule(!wantToReschedule)}
      >
        <View
          className={`w-6 h-16 rounded-md border ${wantToReschedule ? "border-Primary" : "border-Gray-mediumQuickSilver"} items-center justify-center `}
        >
          {wantToReschedule && <Feather name="check" size={16} color="white" />}
        </View>
        <Text className={`text-base text-black-black ${getRegularPlatForm}`}>
          Client Didn't Join
        </Text>
      </Pressable>

      {/** Add Rating Button and Re-Schedule Button: */}
      {wantToReschedule ? (
        <>
          <CustomButton
            title="Re-Schedule"
            textClassName="bg-Primary"
            onPress={() => {}}
          />
        </>
      ) : (
        <>
          <CustomButton
            onPress={handleAddRating}
            title="Add Rating"
            textClassName="bg-Primary"
          />
        </>
      )}
    </View>
  );
};

export default AddRatingPopup;
