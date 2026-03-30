import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  Alert,
  TouchableOpacity,
} from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import resumeData from "../../../json/resumeData.json";
import {
  getBoldPlatForm,
  getRegularPlatForm,
  getSemiBoldPlatForm,
} from "@/src/utils/platform";
import image from "@/src/constants/image";
import {
  Entypo,
  FontAwesome,
  FontAwesome5,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import { colors } from "@/src/constants/colors";
import CustomButton from "../../globalComponents/customButton";
import hiring_manager from "../../../json/hiring_manager.json";
import { useFocusEffect } from "expo-router";
import api from "@/src/api/axios";
import ScheduleInterviewModal from "./scheduleInterviewModal";
import CustomModalPopUp from "../../globalComponents/customModalPopUp";
import InterviewDetailsContent from "./interviewDetailsContent";
import formatError from "@/src/utils/formatError";
import { API_ROUTES } from "@/src/config/api-routes";
import {
  InterviewType,
  ResourceAvailable,
  shortlistResource,
} from "@/src/interface/search.interface";

// interface ManagerProp {
//   id: number;
//   name: string;
//   email: string;
// }
interface ManagerProp {
  id: number;
  name: string;
}

interface ResumePopUpModalProps {
  resourceData: any; // Ideally import ResourceAvailable interface here
  onSchedulePress?: () => void;
}
interface ResumePopUpModalProps2 {
  resourceId: number;
  onSchedulePress?: () => void;
}

const ResumePopUpModal: React.FC<ResumePopUpModalProps2> = ({
  resourceId,
  onSchedulePress,
}) => {
  const [resourceData, setResourceData] = useState<ResourceAvailable>();
  const [shortlistData, setShortlistData] = useState<shortlistResource>();
  const [avialableManager, setAvialableManager] = useState<ManagerProp[]>([]);
  const [selectedManager, setSelectedManager] = useState<ManagerProp | null>(
    null
  );
  const [interviews, setInterviews] = useState<InterviewType[]>([]);

  const [viewState, setViewState] = useState<
    "unShortlist" | "readyToSchedule" | "shortlisted" | "interviewd"
  >("unShortlist");

  const [activeTab1, setActiveTab1] = useState<"Resume" | "Interview">(
    "Resume"
  );

  // const [scheduleVisible, setScheduleVisible] = useState(false);
  // const [resumeCandidate] = useState([resumeData.candidate]);

  // const [isShortlisted, setIsShortlisted] = useState(false); // -
  const [isShortListing, setIsShortListing] = useState(false);
  const [isManagerListVisible, setIsManagerListVisible] = useState(false);
  const [projectActiveTab, setProjectActiveTab] = useState(0);
  // const [shortlistId, setShortlistId] = useState<number | null>(null); // -
  // const [resourceEmail, setResourceEmail] = useState(""); // -

  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const currentProject =
    resourceData?.projects && resourceData.projects[projectActiveTab];

  // const [hiringManager] = useState([hiring_manager.hiringManagers]);
  // const [hiringManager] = useState(hiring_manager.hiringManagers);
  // const hiringManager: ManagerProp[] = hiring_manager.hiringManagers;
  // console.log(hiringManager);
  // const currentProject = (txt: any) => {
  //   txt.projects((indx: any) => indx === activeTab);
  // };

  const handleSelectManager = (hr: ManagerProp) => {
    setSelectedManager(hr);
    setIsManagerListVisible(false);
  };

  // const handleShortlist = () => {
  //   setIsShortListing(true); // Start the spinner

  //   // Simulate a 1.5 second delay
  //   setTimeout(() => {
  //     setIsShortListing(false); // Stop the spinner
  //     setIsShortlisted(true);
  //     Alert.alert("Success: Candidate has been shortlisted!");
  //   }, 1500);
  // };

  // const handleGetShortlistData = useCallback(async () => {
  //   try {
  //     const response = await api.get("api/shortlist/");
  //     console.log("Shortlist Get Available:", response);
  //     const data = response.data;

  //     const shortListArray = data?.shortlist || [];

  //     // const exists = shortListArray.some(
  //     //   (item: any) => item?.resource_id === resourceData?.id
  //     // );
  //     // setIsShortlisted(exists);

  //     // if (exists) {
  //     //   const match = shortListArray.find(
  //     //     (item: any) => item?.resource_id === resourceData?.id
  //     //   );

  //     const match = shortListArray.find(
  //       (item: any) => item?.resource_id === resourceData?.id
  //     );

  //     if (match) {
  //       setIsShortlisted(true);
  //       setShortlistId(match.id);
  //       const resourceDetail = data?.resource_details?.find(
  //         (r: any) => r.id === resourceData?.id
  //       );
  //       setResourceEmail(resourceDetail?.email || "");

  //       // if (match && match.manager_id && !selectedManager) {
  //       //   setSelectedManager({
  //       //     id: match.manager_id,
  //       //     name: match.manager_name,
  //       //   });
  //       // }

  //       if (match.manager_id && !selectedManager) {
  //         setSelectedManager({
  //           id: match.manager_id,
  //           name: match.manager_name || "Assigned Manager",
  //         });
  //       }
  //     }
  //     // }
  //     console.log("Fetched shortlist :", data.shortlist);
  //   } catch (error: any) {
  //     formatError(error);
  //     console.log("error!:", formatError);
  //   }
  // }, [resourceData?.id, selectedManager]);

  const handlePostShortlistData = async () => {
    if (!resourceData || !selectedManager) {
      Alert.alert(
        "Selection Missing",
        "Please Select Both Resource and Hiring Manager"
      );
      return;
    }

    const shortListData = {
      resource_id: resourceData.id,
      manager_id: selectedManager.id,
    };

    console.log("Shortlist Query:", shortListData);

    setIsShortListing(true);

    try {
      // const response = await api.post("/api/shortlist/", shortListData);
      const response = await api.post("/api/shortlist/", shortListData);
      console.log("Shortlist response:", response.data);

      // setIsShortlisted(true);
      setViewState("readyToSchedule");

      setShortlistData(response?.data);
      setInterviews(response?.data?.interview);

      // Immediately Refresh the Get ShortList Data:

      Alert.alert("Success", "Candidate has been shortlisted!");

      // await handleGetShortlistData();

      // Force component re-render by updating a state
      // This will trigger the button to change

      // resourceData({ ...resourceData });

      // setResumeModalVisible(false);

      // ✅ ADD THIS: Small delay then reopen with updated state
      // setTimeout(() => {
      //   setResumeModalVisible(true);
      // }, 100);

      // setResumeModalVisible(false); // close popup
    } catch (error: any) {
      formatError(error);
      console.log("ShortList:", formatError);
    } finally {
      setIsShortListing(false);
    }
  };

  // Called when "Create Meeting" is clicked in the Schedule form
  const handleMeetingCreated = () => {
    setViewState("interviewd"); // Switch to the tabbed layout
    setActiveTab1("Interview"); // Default to the new interview info
  };

  // const handleGetManager = useCallback(async () => {
  //   try {
  //     const res = await api.get(
  //       "/apigateway/sub_user/?scope=company&include_self=true/"
  //     );
  //     const data: ManagerProp[] = res.data;
  //     setAvialableManager(data);
  //   } catch (error) {}
  // }, []);

  // useFocusEffect(
  //   useCallback(() => {
  //     console.log("[Search] focused → close filter");
  //     handleGetManager();
  //     return () => {
  //       console.log("[Search] unfocus cleanup");
  //     };
  //   }, [handleGetManager])
  // );

  useFocusEffect(
    useCallback(() => {
      const getResumeData = async () => {
        const [response1, response2, response3] = await Promise.all([
          api.get(API_ROUTES.users.resources.byId(resourceId)),
          api.get(API_ROUTES.shortlist.byResourceId(resourceId)),
          api.get(API_ROUTES.users.subusers.subUsersAndMe),
        ]);
        console.log("response1", response1);
        console.log("response2", response2);
        console.log("response3", response3);

        const response1data: ResourceAvailable = response1?.data;
        const response2data: shortlistResource =
          response2?.data?.shortlist?.[0];
        const response3data: ManagerProp[] = response3?.data;

        setResourceData(response1data);
        setShortlistData(response2data);
        setInterviews(response2data?.interview);
        setAvialableManager(response3data);

        const doesHaveInterviews =
          !!response2data?.id &&
          !!response2data?.interview?.find(
            (int) => !int.cancelled && !int.client_joined
          );

        console.log(
          "Check 1",
          !!response2data?.interview?.find(
            (int) => !int.cancelled && !int.client_joined
          )
        );

        console.log("Check 2", response2data?.interview);

        const isShortlisted = !!response2data?.id;
        const shortlistedManager =
          response3data?.find((mg) => mg.id === response2data?.manager_id) ||
          null;

        if (doesHaveInterviews) {
          console.log("Interview Scheduled");
          setViewState("interviewd");
          setSelectedManager(shortlistedManager);
        } else if (isShortlisted) {
          setViewState("shortlisted");
          setSelectedManager(shortlistedManager);
        } else {
          setViewState("unShortlist");
        }
      };

      getResumeData();
    }, [])
  );

  // handling what if later the interviews status git changed( new, cancelled, re-scheduled)
  useEffect(() => {
    const doesHaveInterviews =
      shortlistData?.id &&
      !!interviews?.find((int) => !int.cancelled && !int.client_joined);

    if (doesHaveInterviews) {
      setViewState("interviewd");
      setActiveTab1("Interview");
    }
  }, [interviews]);

  const activeInterviews = shortlistData?.interview?.find(
    (item) => item.cancelled === false
  );

  const managerNameForDisplay =
    selectedManager?.name ||
    avialableManager.find((m) => m.id === activeInterviews?.manager_id)?.name;

  if (!resourceData) return null;

  return (
    <View className={`flex-1`}>
      {viewState === "interviewd" && (
        <View className="flex-row border-b border-gray-100 mb-4">
          <TouchableOpacity
            onPress={() => setActiveTab1("Resume")}
            className={`flex-1 pb-2 ${activeTab1 === "Resume" ? "border-b-2 border-Primary" : ""}`}
          >
            <Text
              className={`text-center ${activeTab1 === "Resume" ? "text-Primary font-bold" : "text-gray-400"}`}
            >
              Resume
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setActiveTab1("Interview")}
            className={`flex-1 pb-2 ${activeTab1 === "Interview" ? "border-b-2 border-Primary" : ""}`}
          >
            <Text
              className={`text-center ${activeTab1 === "Interview" ? "text-Primary font-bold" : "text-gray-400"}`}
            >
              Interview Details
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {viewState === "shortlisted" && shortlistData?.id && selectedManager ? (
        <ScheduleInterviewModal
          resourceId={resourceData?.id}
          shortlistId={shortlistData?.id}
          managerId={selectedManager?.id}
          managerName={selectedManager?.name}
          resourceEmail={resourceData?.email}
          onCreate={setInterviews}
          onClose={() => setViewState("readyToSchedule")}
        />
      ) : activeTab1 === "Interview" &&
        shortlistData?.manager_id &&
        managerNameForDisplay ? (
        <InterviewDetailsContent
          resourceId={resourceData?.id}
          interviews={interviews ?? []}
          managerName={managerNameForDisplay}
          managerId={shortlistData?.manager_id}
          resourceEmail={resourceData.email}
          shortlistId={shortlistData.id}
          onInterviewCreate={setInterviews}
        />
      ) : (
        <View className={`flex-1 gap-4`}>
          {/** Header Section: */}
          <View className={`flex flex-row items-center justify-between`}>
            <View className={`flex flex-row items-center gap-2`}>
              <View className={`relative`}>
                <Image
                  source={image.userImage}
                  className={`w-12 h-12 rounded-full`}
                />

                <MaterialCommunityIcons
                  name="check-decagram"
                  size={16}
                  color={colors.primary}
                  className={`absolute left-8 bottom-0`}
                />
              </View>

              <View>
                <Text
                  className={`text-black-chineseBlack text-sm ${getBoldPlatForm("medium")}`}
                >
                  R#0000{resourceData.id}
                </Text>
                <Text
                  className={`text-Gray-dustGray ${getRegularPlatForm} text-xs`}
                >
                  {resourceData.department}
                </Text>
              </View>
            </View>

            <Text
              className={`text-Primary text-base ${getSemiBoldPlatForm("semibold")}`}
            >
              ${resourceData.client_rate}/Hour
            </Text>
          </View>

          {/** Experience and Percentage Section: */}
          <View className={`flex flex-row gap-2`}>
            <View
              className={`flex flex-row items-center gap-2 border border-Primary w-[49%] rounded-md px-2 py-2`}
            >
              <Entypo name="briefcase" size={16} color={colors.primary} />
              <View>
                <Text
                  className={`${getRegularPlatForm} text-Gray-dustGray text-xs`}
                >
                  Experience
                </Text>
                <Text className={`${getBoldPlatForm("medium")} text-sm`}>
                  {resourceData.total_experience} Years{" "}
                  <Text
                    className={`text-Gray-quickSilver text-xs ${getRegularPlatForm}`}
                  >
                    ({resourceData.relevant_experience} Years)
                  </Text>
                </Text>
              </View>
            </View>

            {/** Percentage Box */}
            <View
              className={`flex flex-row items-center gap-2 border border-Primary w-[49%] rounded-md px-2 py-2`}
            >
              <FontAwesome
                name="graduation-cap"
                size={16}
                color={colors.primary}
              />
              <View>
                <Text
                  className={`${getRegularPlatForm} text-Gray-dustGray text-xs`}
                >
                  CGPA/Percentage
                </Text>
                <Text className={`${getBoldPlatForm("medium")} text-sm`}>
                  {resourceData.education[0].score} %
                </Text>
              </View>
            </View>
          </View>

          {/** Education Section: */}
          <View
            className={`flex flex-row items-center gap-2 border border-Primary w-full rounded-md px-2 py-2`}
          >
            <FontAwesome
              name="graduation-cap"
              size={16}
              color={colors.primary}
            />
            <View>
              <Text
                className={`${getRegularPlatForm} text-Gray-dustGray text-xs`}
              >
                Education
              </Text>
              <Text className={`${getBoldPlatForm("medium")} text-sm`}>
                {resourceData.education[0].degree}{" "}
                <Text
                  className={`text-Gray-quickSilver text-xs ${getRegularPlatForm}`}
                >
                  ({resourceData.education[0].start_date.split("-")[0] || null}{" "}
                  - {resourceData.education[0].end_date.split("-")[0] || null})
                </Text>
              </Text>
              <Text
                className={`text-Gray-quickSilver text-xs ${getRegularPlatForm}`}
              >
                ({resourceData.education[0].major})
              </Text>
            </View>
          </View>

          {/** Skills Section: */}
          <View
            className={`flex flex-row items-center gap-2 border border-Primary w-full rounded-md px-2 py-2`}
          >
            <FontAwesome5 name="tools" size={16} color={colors.primary} />
            <View>
              <Text
                className={`${getRegularPlatForm} text-Gray-dustGray text-xs`}
              >
                Skills
              </Text>
              <Text className={`${getBoldPlatForm("medium")} text-sm`}>
                {resourceData.primary_skills[0].name}{" "}
              </Text>
              <Text
                className={`text-Gray-quickSilver text-xs ${getRegularPlatForm}`}
              >
                ({resourceData.skills[0].name})
              </Text>
            </View>
          </View>

          {/** Project Section: */}
          <View style={{ height: 30 }}>
            <ScrollView
              showsHorizontalScrollIndicator={false}
              horizontal
              contentContainerStyle={{ flexGrow: 1 }}
            >
              {resourceData.projects.map((pr: any, indx: number) => {
                const projectTab = indx + 1;

                return (
                  <Pressable
                    key={pr.id}
                    className={` flex-1 justify-evenly border-b-2 ${projectActiveTab === indx ? "border-Primary" : "border-blue-paleBlue"}  pb-1`}
                    onPress={() => {
                      console.log("Color Changed!");
                      setProjectActiveTab(indx);
                    }}
                  >
                    <Text
                      className={` text-base ${getBoldPlatForm("medium")} ${projectActiveTab === indx ? "text-Primary" : "text-Gray-quickSilver"}`}
                    >
                      Project {indx + 1}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ flexGrow: 1 }}
          >
            {currentProject ? (
              <View className={`flex-1 gap-2 bg-pink-300.`}>
                <Text
                  className={`text-black-jetBlack text-base ${getBoldPlatForm("medium")}`}
                >
                  {currentProject.name}
                </Text>
                <Text
                  className={`text-Gray-quickSilver text-sm ${getRegularPlatForm}`}
                >
                  {
                    monthNames[
                      parseInt(currentProject.start_date.split("-")[1] || "") -
                        1
                    ]
                  }{" "}
                  {currentProject.start_date.split("-")[0] || ""} - {""}
                  {
                    monthNames[
                      parseInt(currentProject.end_date.split("-")[1] || "") - 1
                    ]
                  }{" "}
                  {currentProject.end_date.split("-")[0] || ""}
                </Text>
                <View className={`items-center justify-between flex flex-row`}>
                  <Text
                    className={`text-Gray-quickSilver text-xs ${getBoldPlatForm("medium")}`}
                  >
                    Tools:{" "}
                    <Text className={`text-black-chineseBlack text-sm`}>
                      {currentProject.tools}
                    </Text>
                  </Text>
                  <Text
                    className={`text-Gray-quickSilver text-xs ${getBoldPlatForm("medium")}`}
                  >
                    Client:{" "}
                    <Text className={`text-black-chineseBlack text-sm`}>
                      {currentProject.client}
                    </Text>
                  </Text>
                </View>
                <Text
                  className={`text-black-jetBlack text-xs ${getRegularPlatForm}`}
                >
                  {currentProject.description}
                </Text>
              </View>
            ) : (
              <View>
                <Text> No Project</Text>
              </View>
            )}
          </ScrollView>

          {/* <ScrollView
              key={indx}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ flexGrow: 1 }}
            >
              {txt.projects.map((proj, index) => (
                <View key={index} className={`flex-1 gap-2`}>
                  <Text
                    className={`text-black-jetBlack text-base ${getBoldPlatForm("medium")}`}
                  >
                    {proj.title}
                  </Text>
                  <Text
                    className={`text-Gray-quickSilver text-sm ${getRegularPlatForm}`}
                  >
                    {proj.duration}
                  </Text>
                  <View
                    className={`items-center justify-between flex flex-row`}
                  >
                    <Text
                      className={`text-Gray-quickSilver text-xs ${getBoldPlatForm("medium")}`}
                    >
                      Tools:{" "}
                      <Text className={`text-black-chineseBlack text-sm`}>
                        {proj.tools}
                      </Text>
                    </Text>
                    <Text
                      className={`text-Gray-quickSilver text-xs ${getBoldPlatForm("medium")}`}
                    >
                      Client:{" "}
                      <Text className={`text-black-chineseBlack text-sm`}>
                        {proj.client}
                      </Text>
                    </Text>
                  </View>
                  <Text
                    className={`text-black-jetBlack text-xs ${getRegularPlatForm}`}
                  >
                    {proj.description}
                  </Text>
                </View>
              ))}
            </ScrollView> */}

          {/** Button Section: */}

          <CustomButton
            title={
              selectedManager ? (
                <Text className="text-Primary">
                  Hiring Manager:{" "}
                  <Text className="text-black-chineseBlack">
                    {selectedManager.name}
                  </Text>
                </Text>
              ) : (
                "Hiring Manager"
              )
            }
            containerClassName="bg-white border border-Gray-neutralGray relative"
            textClassName={`${selectedManager?.name ? "text-Primary" : "text-Gray-quickSilver"}`}
            onPress={() => setIsManagerListVisible(!isManagerListVisible)}
          />

          {viewState === "interviewd" ? (
            // State 3: Interview is done button navigate backs to detail tab:

            <CustomButton
              title="Interview Scheduled"
              onPress={() => setActiveTab1("Interview")}
              containerClassName="bg-Primary"
            />
          ) : viewState === "unShortlist" ? (
            <View>
              <CustomButton
                title="Shortlist"
                onPress={handlePostShortlistData}
                loading={isShortListing}
                disabled={isShortListing || !selectedManager}
                containerClassName={
                  !selectedManager ? "opacity-50" : "opacity-100"
                }
              />
            </View>
          ) : (
            <View>
              <CustomButton
                title="Schedule Interview"
                // onPress={() => setScheduleVisible(true)}
                // onPress={onSchedulePress}
                onPress={() => {
                  console.log("#### :", shortlistData, "#", selectedManager);
                  setViewState("shortlisted");
                }}
              />
            </View>
          )}

          {/* {scheduleVisible && (
            <CustomModalPopUp
              visible={scheduleVisible}
              // onClose={() => setScheduleVisible(true)}
              onClose={() => setViewState("scheduling")}
            >
              <ScheduleInterviewModal
                resourceId={`R#0000${resourceData.id}`}
                managerName={selectedManager?.name}
                onClose={() => setScheduleVisible(false)}
              />
            </CustomModalPopUp>
          )} */}

          {/** Only showing the 'Clear' button if someone is selected */}
          {/* {selectedManager && (
              <Pressable
                onPress={() => setSelectedManager(null)}
                className={`absolute bottom-20 right-2`}
              >
                <MaterialCommunityIcons name="close-circle" size={20} />
              </Pressable>
            )} */}

          {isManagerListVisible && (
            <View
              className={` absolute bottom-28 right-32 bg-white shadow-lg border border-Gray-neutralGray px-4 py-2 rounded-md `}
            >
              {avialableManager.map((manager) => {
                console.log("Manager list: ", manager.name);
                return (
                  <Pressable
                    key={manager.id}
                    className={`py-2 `}
                    // onPress={() => {
                    //   setSelectedManager(manager);
                    //   setIsManagerListVisible(false);
                    // }}
                    onPress={() => handleSelectManager(manager)}
                  >
                    <Text
                      className={`${selectedManager?.id === manager.id ? "text-black-chineseBlack" : "text-Gray-quickSilver"}`}
                    >
                      {manager.name}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          )}
        </View>
      )}
    </View>
  );
};

export default ResumePopUpModal;
