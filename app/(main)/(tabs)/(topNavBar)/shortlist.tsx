import {
  View,
  Text,
  ScrollView,
  Pressable,
  Alert,
  TextInput,
} from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import CustomCardLayout from "@/src/components/globalComponents/customCardLayout";
import CustomSafeAreaView from "@/src/components/globalComponents/customSafeAreaView";
import CustomMainLayout from "@/src/components/authComponents/customMainLayout";
import MainLayout from "@/src/components/mainContentComponents/mainLayout";
// import shortlist_resource from "../../../../src/json/shortlist_resource.json";
import { Entypo, EvilIcons, Feather, MaterialIcons } from "@expo/vector-icons";
import { colors } from "@/src/constants/colors";
import {
  getBoldPlatForm,
  getRegularPlatForm,
  getSemiBoldPlatForm,
} from "@/src/utils/platform";
import CustomButton from "@/src/components/globalComponents/customButton";
import api from "@/src/api/axios";
import {
  shortlistResource,
  DepartMentProps,
  ProjectProps,
} from "@/src/interface/search.interface";
import formatError from "@/src/utils/formatError";
import DateTimePicker from "@react-native-community/datetimepicker";
import PurchaseOrderCartView from "@/src/components/(shortlistComponents)/purchaseOrderCartView";
import { API_ROUTES } from "@/src/config/api-routes";
import CustomModalPopUp from "@/src/components/globalComponents/customModalPopUp";
import ResumePopUpModal from "@/src/components/(searchComponents)/resumePopUpContent/resumePopUpModal";
import { renderingComponentStatusBased } from "@/src/components/(searchComponents)/resumePopUpContent/interviewDetailsContent";

const dateFormat = (d: Date | null) => {
  if (!d) return "--";

  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyy = d.getFullYear();
  return `${dd}-${mm}-${yyy}`;
};

type poDates = {
  startDate: Date | null;
  endDate: Date | null;
};

const Shortlist = () => {
  const [poDatesById, setPoDatesById] = useState<Record<number, poDates>>({});

  const [shortlistedResources, setShortlistedResources] = useState<
    shortlistResource[]
  >([]);

  // open resume & int details
  const [selectedResourceForOverview, setSelectedResourceForOverview] =
    useState<number | null>(null);

  const handleOpenResumeModal = (resourceId: number) => {
    setSelectedResourceForOverview(resourceId);
  };

  // UseState for selecting CheckBoxes:
  const [selectedId, setSelectedId] = useState<number[]>([]);

  // Track if we are looking at the list or the PO form
  const [isCartView, setIsCartView] = useState(false);

  const [picker, setPicker] = useState<{
    open: boolean;
    shortlistId: number | null;
    field: "start" | "end";
  }>({
    open: false,
    shortlistId: null,
    field: "start",
  });

  // Filter selected resource for the second view:
  const selectedResources =
    shortlistedResources?.filter((r) => selectedId.includes(r.id)) || [];

  const handleGetShortlistData = useCallback(async () => {
    try {
      const res = await api.get("/api/shortlist/");
      console.log("Shortlisted Full Avialable Data: ", res.data);
      // console.log("First Shorltist Item: ", res.data.shortlist[0]);
      // console.log(
      //   "First Resource Details Item: ",
      //   res.data.resource_details[0],
      // );

      const shortlistArray = res.data?.shortlist;
      const resourceDetailsArray = res.data?.resource_details;

      console.log("📋 Shortlist array:", shortlistArray);
      console.log("📋 Resource details array:", resourceDetailsArray);

      const mergeData = shortlistArray.map((shortlistItem: any) => {
        const resourceDetail = resourceDetailsArray.find(
          (resource: any) => resource.id === shortlistItem.resource_id,
        );
        console.log(
          `🔗 Shortlist ${shortlistItem.id} → Resource ${resourceDetail?.id}`,
        );

        return {
          ...shortlistItem,
          resource_details: resourceDetail || null,
        };
      });

      console.log("✅ Merged data:", mergeData);
      setShortlistedResources(mergeData);
    } catch (error) {
      formatError(error);
      console.log("Error: ", formatError);
    }
  }, []);

  //Toggle function for the cart:
  const handleCartPress = () => {
    if (selectedId.length > 0) {
      console.log("Selected Id is: ", selectedId.length);

      setIsCartView(true);
    } else {
      Alert.alert(
        "Empty Selection",
        "Please select at least one resource first.",
      );
    }
  };

  console.log("isCartView 🔥", isCartView);

  //Function to toggle checkBox selection:
  const toggleSelection = (id: number) => {
    if (selectedId.includes(id)) {
      setSelectedId(selectedId.filter((item) => item !== id));
    } else {
      setSelectedId([...selectedId, id]);
    }
  };

  //function to delete a specific item
  const deleteResource = (id: number) => {
    Alert.alert("Delete", "Are you sure you want to remove this resource?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          setShortlistedResources(
            shortlistedResources.filter((item) => item.id !== id),
          );
          setSelectedId(selectedId.filter((item) => item !== id)); // Clean up selection if deleted
        },
      },
    ]);
  };

  useEffect(() => {
    handleGetShortlistData();
  }, []);

  if (isCartView) {
    return (
      <PurchaseOrderCartView
        onBack={() => {
          setIsCartView(false);
        }}
        selectedId={selectedId}
        selectedResources={selectedResources}
        setSelectedId={setSelectedId}
        setShortlistedResources={setShortlistedResources}
      />
    );
  }

  return (
    <MainLayout>
      <Pressable
        className={`w-[40%] h-10 px-2  bg-white border border-Gray-ashGray rounded-md items-center justify-center. self-end flex-row justify-between. gap-2 `}
        onPress={() => {
          console.log("Hi I'm inside the cart view!!!");
          handleCartPress();
        }}
      >
        <Text
          className={`text-sm text-black-chineseBlack ${getBoldPlatForm("medium")}`}
        >
          Select for PO
        </Text>
        <View className={`relative`}>
          <EvilIcons name="cart" size={20} color={colors.primary} />

          {selectedId.length > 0 && (
            <View
              className={`absolute -top-1 -right-1 w-3 h-3 rounded-full items-center justify-center border border-Primary`}
            >
              <Text className={` text-[6px] text-Primary   `}>
                {selectedId.length}
              </Text>
            </View>
          )}
        </View>
      </Pressable>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View className={`w-full bg-pink-300. flex-1 gap-2 mt-2 mb-2`}>
          {shortlistedResources.map((resource, indx) => {
            const interviewStatus = renderingComponentStatusBased(
              resource?.interview?.sort((a, b) => b.id - a.id)?.at(0),
            );

            const interviewStatusText =
              interviewStatus === "infutue"
                ? "Interview"
                : interviewStatus === "cancelled"
                  ? "Cancel"
                  : interviewStatus === "on-going"
                    ? "Interview"
                    : interviewStatus === "rated"
                      ? "Rated"
                      : interviewStatus === "didnotjoin"
                        ? "Did not join"
                        : interviewStatus === "unrated"
                          ? "Add rating"
                          : interviewStatus === "no-interview";

            return (
              <View
                key={resource.id}
                className={`w-full bg-yellow-300. flex-row items-center`}
              >
                {/** CheckBox and Delete Column(left) */}
                <View className={`w-[10%] items-center gap-10`}>
                  <Pressable onPress={() => toggleSelection(resource.id)}>
                    <MaterialIcons
                      name={
                        selectedId.includes(resource.id)
                          ? "check-box"
                          : "check-box-outline-blank"
                      }
                      size={24}
                      color={
                        selectedId.includes(resource.id)
                          ? colors.primary
                          : colors.Gray.ashShadeGray
                      }
                    />
                  </Pressable>

                  <Pressable onPress={() => deleteResource(resource.id)}>
                    <Feather name="trash-2" size={20} color="red" />
                  </Pressable>
                </View>
                {/** Card Content */}
                <CustomCardLayout key={indx} containerClassName="w-[90%]">
                  <View className=" flex flex-row justify-between items-center">
                    {/** Left Side Content Resource Id, Primary and Skills */}
                    <View className={`bg-yellow-300. w-[65%] gap-2`}>
                      {/** Resource Id */}
                      <View className={`flex flex-row items-center gap-2`}>
                        <Text
                          className={`text-black-chineseBlack text-sm ${getRegularPlatForm}`}
                        >
                          R#000000{resource.resource_id}
                        </Text>
                        <MaterialIcons
                          name="verified"
                          color={colors.primary}
                          size={18}
                        />
                      </View>

                      {/** Primary and Skills */}

                      <View className={`flex-1 gap-1`}>
                        <Text
                          className={`text-black-chineseBlack ${getRegularPlatForm} text-lg`}
                        >
                          {resource.resource_details?.skills
                            .map((s) => s.name)
                            .join(", ")}
                        </Text>
                        <Text
                          className={`text-Gray-dustGray ${getRegularPlatForm} text-sm`}
                        >
                          {resource.resource_details?.primary_skills
                            .map((ps) => ps.name)
                            .join(", ")}
                        </Text>
                      </View>
                    </View>

                    {/** Right Side Content Client Rate, Status and Details */}
                    <View
                      className={`bg-sky-400. w-[35%] flex items-center gap-2`}
                    >
                      {/** Client Rate */}
                      <View>
                        <Text
                          className={`text-sm text-Primary ${getSemiBoldPlatForm("semibold")}`}
                        >
                          ${resource.resource_details?.client_rate}
                          <Text
                            className={`text-xs text-Gray-ashShadeGray ${getSemiBoldPlatForm("semibold")}`}
                          >
                            (INR.234)
                          </Text>
                        </Text>
                      </View>

                      {/** Status */}

                      <View className={`flex-row items-center gap-2`}>
                        <View className="rounded-full w-2 h-2 bg-green-400" />
                        <Text
                          className={`${getRegularPlatForm} text-sm text-start text-Primary`}
                        >
                          {interviewStatusText}
                        </Text>
                      </View>

                      {/** Details */}
                      <CustomButton
                        title="Details"
                        onPress={() =>
                          handleOpenResumeModal(resource.resource_id)
                        }
                        containerClassName="bg-Primary"
                      />
                    </View>
                  </View>

                  {/* <View className={`flex-1 gap-1`}> */}

                  <View>
                    <Text
                      className={`text-Gray-ashShadeGray text-sm ${getRegularPlatForm}`}
                    >
                      {resource.resource_details?.total_experience}years /{" "}
                      {resource.resource_details?.relevant_experience}years .{" "}
                      {resource.resource_details?.resource_current_city},{" "}
                      {resource.resource_details?.resource_current_country} .
                      Onsite
                    </Text>
                  </View>
                  {/* </View> */}
                </CustomCardLayout>
              </View>
            );
          })}
        </View>
      </ScrollView>

      {selectedResourceForOverview && (
        <CustomModalPopUp
          visible={!!selectedResourceForOverview}
          onClose={() => setSelectedResourceForOverview(null)}
        >
          <ResumePopUpModal resourceId={selectedResourceForOverview} />
        </CustomModalPopUp>
      )}
    </MainLayout>
  );
};

export default Shortlist;
