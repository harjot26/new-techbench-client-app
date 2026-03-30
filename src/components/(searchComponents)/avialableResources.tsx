import { View, Text, ScrollView, Pressable } from "react-native";
import React, { useCallback, useState } from "react";
import available_resource from "../../json/available_resource.json";
import {
  getBoldPlatForm,
  getRegularPlatForm,
  getSemiBoldPlatForm,
} from "@/src/utils/platform";
import { FontAwesome, MaterialIcons } from "@expo/vector-icons";
import { colors } from "@/src/constants/colors";
import ResumePopUpModal from "./resumePopUpContent/resumePopUpModal";
import CustomModalPopUp from "../globalComponents/customModalPopUp";
import api from "@/src/api/axios";
import { useFocusEffect } from "expo-router";
import formatError from "@/src/utils/formatError";
import ScheduleInterviewModal from "./resumePopUpContent/scheduleInterviewModal";
import {
  ResourceAvailable,
  shortlistResource,
} from "@/src/interface/search.interface";
import { API_ROUTES } from "@/src/config/api-routes";

// interface ResourceAvailable {
//   client_rate: number;
//   id: number;
//   department: string;
//   primary_skills: [{ id: number; name: string }];
//   skills: [{ id: number; name: string }];
//   total_experience: number;
//   resource_current_city: string;
//   resource_current_country: string;
//   relevant_experience: number;
//   education: {
//     degree: string;
//     major: string;
//     end_date: number;
//     score: number;
//   }[];
//   projects: Project[];
// }

// interface Project {
//   id: number;
//   name: string;
//   duration: string;
//   tools: string;
//   client: string;
//   description?: string;
// }

interface HrManager {
  id: number;
  name: string;
}

const AvialableResources = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedResources, setSelectedResource] = useState<number | null>(
    null
  );
  const [selectedHiringManager, setSelectedHiringManager] = useState<any>(null);
  const [resourceAvialable, setResourcseAvailable] = useState<
    ResourceAvailable[]
  >([]);
  const [shortlistedData, setShortlistedData] = useState<shortlistResource>();
  const [shortlistIDs, setShortlistIDs] = useState<number[]>([]);
  // const [isResumeVisible, setIsResumeVisible] = useState(false);
  // const [isInterviewVisible, setIsInterviewVisible] = useState(false);

  // const handleTrasitionToSchedule = () => {
  //   setIsResumeVisible(false);
  //   setTimeout(() => {
  //     setIsInterviewVisible(true);
  //   }, 400);
  // };

  const handleOpenModel = (resourceId: number) => {
    setSelectedResource(resourceId);
    setIsModalVisible(true);
    // setIsResumeVisible(true);
  };

  // const handleGetResourceAvialable = useCallback(async () => {
  //   try {
  //     const res = await api.get("/apigateway/resources/available/");
  //     console.log("Resource Avialable Data: ", res);
  //     setResourcseAvailable(res.data);
  //   } catch (error) {
  //     formatError(error);
  //     console.log("error!:", formatError);
  //   }
  // }, []);

  // useFocusEffect(
  //   useCallback(() => {
  //     console.log("[Search] focused → close filter");
  //     handleGetResourceAvialable();
  //     return () => {
  //       console.log("[Search] unfocus cleanup");
  //     };
  //   }, [])
  // );

  useFocusEffect(
    useCallback(() => {
      const getResourceData = async () => {
        try {
          const [resourceAvailableResponse, resourceShortlistedResponse] =
            await Promise.all([
              api.get(API_ROUTES.users.resources.available),
              api.get(API_ROUTES.shortlist.all),
            ]);

          console.log("All Resource Available: ", resourceAvailableResponse);
          console.log(
            "All Shortlisted Resources: ",
            resourceShortlistedResponse
          );

          const resourceResponseData: ResourceAvailable[] =
            resourceAvailableResponse?.data;

          const rawShortlist =
            resourceShortlistedResponse?.data?.shortlist || [];
          const shortlistIds = rawShortlist.map(
            (item: any) => item.resource_id
          );
          // const shortlistResponseData: shortlistResource =
          //   resourceShortlistedResponse?.data?.shortlist?.[0];

          setResourcseAvailable(resourceResponseData);
          // setShortlistedData(shortlistResponseData);
          setShortlistIDs(shortlistIds);
        } catch (error) {
          formatError(error);
          console.log("Error: ", formatError);
        }
      };

      getResourceData();
    }, [])
  );

  // useFocusEffect(
  //   useCallback(() => {
  //     const getResourceData = async () => {
  //       try {
  //         const resourceResponse = await api.get(
  //           API_ROUTES.users.resources.available
  //         );
  //         if (resourceResponse?.data) {
  //           console.log("Resources Fetched:", resourceResponse.data.length);
  //           setResourcseAvailable(resourceResponse.data);
  //         }
  //       } catch (error) {
  //         formatError(error);
  //         console.log("Resource Error: ", formatError);
  //       }

  //       try {
  //         const shortlistResource = await api.get(API_ROUTES.shortlist.all);
  //         console.log("Shortlist Fetched:", shortlistResource.data.length);
  //         setShortlistedData(shortlistResource?.data?.shortlist?.[0]);
  //       } catch (error) {
  //         formatError(error);
  //         console.log("Shortlist Error: ", formatError);
  //       }
  //     };

  //     getResourceData();
  //   }, [])
  // );

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View className={`flex-1 gap-2 mt-2 mb-2`}>
        {resourceAvialable.map((resource, indx) => {
          const isShortlisted = shortlistIDs.includes(resource.id);
          return (
            <Pressable
              key={indx}
              className={`w-full border border-Gray-neutralGray h-fit px-2 py-2 rounded-md gap-2`}
              onPress={() => handleOpenModel(resource?.id)}
            >
              <View className="flex flex-row justify-between">
                <View className={`flex-1 gap-1`}>
                  <Text
                    className={`text-black-chineseBlack ${getRegularPlatForm} text-lg`}
                  >
                    {resource.skills[0].name}
                  </Text>
                  <Text
                    className={`text-Gray-dustGray ${getRegularPlatForm} text-sm`}
                  >
                    {resource.primary_skills[0].name}
                  </Text>
                </View>

                <View className={`flex flex-col`}>
                  <Text
                    className={`text-sm text-Primary ${getSemiBoldPlatForm("semibold")} text-end`}
                  >
                    ${resource.client_rate}
                    <Text
                      className={`text-xs text-Gray-ashShadeGray ${getSemiBoldPlatForm("semibold")}`}
                    >
                      (INR.234)
                    </Text>
                  </Text>

                  {isShortlisted && (
                    <View className="flex-row items-center mt-1">
                      <FontAwesome
                        name="circle"
                        size={8}
                        color={colors.primary}
                        style={{ marginRight: 4 }}
                      />
                      <Text
                        className={`text-Primary text-xs ${getSemiBoldPlatForm("semibold")}`}
                      >
                        Shortlisted
                      </Text>
                    </View>
                  )}
                </View>
              </View>
              <View className={`flex-1 gap-1`}>
                <View className={`flex flex-row items-center gap-2`}>
                  <Text
                    className={`text-black-chineseBlack text-sm ${getRegularPlatForm}`}
                  >
                    R#0000{resource.id}
                  </Text>
                  <MaterialIcons
                    name="verified"
                    color={colors.primary}
                    size={18}
                  />
                </View>

                <View>
                  <Text
                    className={`text-Gray-ashShadeGray text-sm ${getRegularPlatForm}`}
                  >
                    {resource.total_experience}years /{" "}
                    {resource.relevant_experience}years .{" "}
                    {resource.resource_current_city},{" "}
                    {resource.resource_current_country} . Onsite
                  </Text>
                </View>
              </View>
            </Pressable>
          );
        })}
      </View>

      {/* RESUME MODAL */}
      {/* {selectedResources && (
        <CustomModalPopUp
          visible={isResumeVisible}
          onClose={() => setIsResumeVisible(false)}
        >
          <ResumePopUpModal
            resourceData={selectedResources}
            onSchedulePress={handleTrasitionToSchedule} // Pass transition function
          />
        </CustomModalPopUp>
      )} */}

      {selectedResources && (
        <CustomModalPopUp
          visible={isModalVisible}
          onClose={() => setIsModalVisible(false)}
        >
          <ResumePopUpModal resourceId={selectedResources} />
        </CustomModalPopUp>
      )}

      {/* INTERVIEW SCHEDULE MODAL */}
      {/* {selectedResources && (
        <CustomModalPopUp
          visible={isInterviewVisible}
          onClose={() => setIsInterviewVisible(false)}
        >
          <ScheduleInterviewModal
            resourceId={`R#0000${selectedResources.id}`}
            managerName={selectedHiringManager?.name} // Assuming this state is set
            onClose={() => setIsInterviewVisible(false)}
          />
        </CustomModalPopUp>
      )} */}
    </ScrollView>
  );
};

export default AvialableResources;
