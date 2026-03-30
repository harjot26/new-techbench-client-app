import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  TextInput,
  Modal,
  Alert,
} from "react-native";
import {
  MaterialCommunityIcons,
  MaterialIcons,
  SimpleLineIcons,
} from "@expo/vector-icons";
import { colors } from "@/src/constants/colors";
import CustomButton from "@/src/components/globalComponents/customButton";
import {
  getBoldPlatForm,
  getRegularPlatForm,
  getSemiBoldPlatForm,
} from "@/src/utils/platform";
import formatError from "@/src/utils/formatError";
import api from "@/src/api/axios";
import { API_ROUTES } from "@/src/config/api-routes";
import {
  clientProcurementType,
  ResourceAvailable,
} from "@/src/interface/search.interface";
import { openLocalFiles } from "@/src/utils/filePicker";
import { min } from "date-fns";
import { router } from "expo-router";
import TermsScreen from "../termsCondtion/termsScreen";
import CustomModalPopUp from "../globalComponents/customModalPopUp";
import { PreviewPdf } from "@/src/utils/previewPdf";
import { DownloadShare } from "@/src/utils/downloadShare";
import DocumentHistoryTable from "./documentHistoryTable";
import MainLayout from "../mainContentComponents/mainLayout";

const steps = [
  { id: 1, title: "Generate SOW" },
  { id: 2, title: "Upload SOW" },
  { id: 3, title: "Purchase Order ID" },
  { id: 4, title: "Upload Purchase Order" },
  { id: 5, title: "Complete" },
  // { id: 6, title: "Finish" },
] as const;

const ProcurementDetails = ({
  order,
  onBack,
  setOrder,
}: {
  order: clientProcurementType;
  setOrder: React.Dispatch<React.SetStateAction<clientProcurementType | null>>;
  onBack: () => void;
}) => {
  console.log("Procurement", order);
  const [expandedResource, setExpandedResource] = useState<number | null>(0);
  // const [currentStep, setCurrentStep] = useState<-1 | 1 | 2 | 3 | 4 | 5>(1);
  const [currentStep, setCurrentStep] = useState(1);
  const [avialableRes, setAvialableRes] = useState<ResourceAvailable[]>([]);
  const [purchaseOrderId, setPurchaseOrderId] = useState("");
  const [uploadedSOW, setUploadedSOW] = useState<{
    name: string;
    uri: string;
  } | null>(null);
  const [uploadedPo, setUploadedPO] = useState<{ name: string } | null>(null);
  const [termsAccepted, setTermAccepted] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [openRejectPopUp, setRejectPopUp] = useState(false);

  const MIN_STEP = 1;
  const MAX_STEP = steps.length;

  const goNext = () => {
    setCurrentStep((prev) => Math.min(prev + 1, MAX_STEP));
  };

  const goBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, MIN_STEP));
  };

  useEffect(() => {
    const getHandleBulkResourceData = async () => {
      try {
        const res = await api.get(
          API_ROUTES.users.resources.bulk_resources(
            order.hired_resources_detail
              .map((r) => r.resource_id.toString())
              .join(","),
          ),
        );
        console.log("Bulk Resource Get Data: ", res);
        setAvialableRes(res?.data);
      } catch (error) {
        formatError(error);
        console.log("Get Bulk Resource Data Error: ", formatError);
      }
    };
    getHandleBulkResourceData();
  }, [order]);

  const generateSow = async () => {
    try {
      const res = await api.post(API_ROUTES.procuremnet.generate_sow, null, {
        params: {
          id: order.id,
        },
      });

      console.log("Sending Sow Res: ", res);
      const sowPdfUrlOpen = res?.data?.s3_url;
      if (!sowPdfUrlOpen) return;

      await PreviewPdf(sowPdfUrlOpen);

      // Alert.alert("Download SOW", "Do you want to download this document?", [
      //   { text: "Cancel", style: "cancel" },
      //   {
      //     text: "Download",
      //     onPress: () => DownloadShare(sowPdfUrlOpen, `SOW_${order.id}.pdf`),
      //   },
      // ]);
      // need to ask or check how I can open this url on phone
      // setCurrentStep(2);
      goNext();
    } catch (error) {
      formatError(error);
      console.log("Sow Error: ", formatError);
    }
  };

  const uploadSow = async () => {
    try {
      const files = await openLocalFiles();
      if (!files.length) return;

      const sowPdf = files[0];
      setUploadedSOW({ name: sowPdf.name, uri: sowPdf.uri });

      const formData = new FormData();

      formData.append("sow_document", {
        uri: sowPdf.uri,
        name: sowPdf.name,
        type: sowPdf.mimeType,
      } as any);
      formData.append("client_po", order.id.toString());
      formData.append(
        "hired_resource",
        JSON.stringify(order.hired_resources_detail.map((h) => h.id)),
      );

      const res = await api.post(API_ROUTES.procuremnet.upload_sow, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("Uploading Sow Res: ", res);
      // setCurrentStep(3);
      goNext();
    } catch (error) {
      formatError(error);
      console.log("Upload Sow Error: ", formatError);
    }
  };

  const handleUpdatePOid = (val: string) => {
    setPurchaseOrderId(val);
    // if (val.length > 5 && val.length < 30) {
    //   setCurrentStep(4);
    // }
  };

  const uploadPurchaseOrder = async () => {
    try {
      const files = await openLocalFiles();
      if (!files.length) return;

      const poPdf = files[0];
      setUploadedPO({ name: poPdf.name });

      const formData = new FormData();

      formData.append("po_document", {
        uri: poPdf.uri,
        name: poPdf.name,
        type: poPdf.mimeType,
      } as any);
      formData.append("client_po", order.id.toString());
      formData.append(
        "hired_resource",
        JSON.stringify(order.hired_resources_detail.map((h) => h.id)),
      );

      const res = await api.post(API_ROUTES.procuremnet.upload_po, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("Upload Po Res: ", res);
      // setCurrentStep(5);
      goNext();
    } catch (error) {
      formatError(error);
      console.log("Upload Po Error: ", formatError);
    }
  };

  const rejectPOC = async () => {
    try {
      const rejectData = {
        id: order.id,
        procurement_approval: false,
        hired_resource: order?.hired_resources_detail,
        note_for_procurement_approval_rejection: rejectReason,
      };

      const res = await api.patch(API_ROUTES.procuremnet.patch, rejectData);
      console.log("Reject Sending to Backend: ", res);
      setRejectPopUp(false);
      setOrder({ ...order, procurement_approval: false });
    } catch (error) {
      formatError(error);
      console.log("RejectPO Error", formatError);
    }
  };

  const CompleteSowPO = async () => {
    try {
      const payload = {
        id: order.id,
        procurement_approval: true,
        hired_resource: order.hired_resources_detail,
        reference_id: purchaseOrderId,
      };

      const res = await api.patch(API_ROUTES.procuremnet.patch, payload);
      console.log("CompleteSowPO Res: ", res);
      Alert.alert("Procurement Approval Successfully!");

      // setCurrentStep(2);
    } catch (error) {
      formatError(error);
      console.log("CompleteSowPO Error: ", formatError);
    }
  };

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      className="bg-white px-2 border border-Gray-neutralGray rounded-md"
    >
      {/* --- HEADER SECTION --- */}
      <View className="mb-4">
        <Pressable onPress={onBack} className="flex-row items-center">
          <MaterialIcons name="arrow-back" size={24} color="black" />
          <View className="ml-2 flex-1">
            <Text className={`${getBoldPlatForm("bold")} text-lg`}>
              Purchase Order Details
            </Text>
            <Text className="text-gray-400 text-xs">
              {currentStep - 1} of 5 steps completed
            </Text>
            <View className="h-1 bg-gray-200 rounded-full mt-1 overflow-hidden">
              <View
                className="h-full bg-Primary"
                style={{ width: `${((currentStep - 1) / 5) * 100}%` }}
              />
            </View>
          </View>
        </Pressable>
      </View>

      {/* --- RESOURCE DETAILS ACCORDION SECTION --- */}
      <View className="border border-gray-200 rounded-xl p-4 mb-4">
        <View className="flex-row justify-between items-center mb-4">
          <View className="flex-row items-center">
            <MaterialIcons name="group" size={20} color="black" />
            <Text className={`${getBoldPlatForm("bold")} ml-2`}>
              Resource Details
            </Text>
          </View>
          <Text className="text-gray-400 text-xs">
            {order?.hired_resources_detail?.length ?? 0} items
          </Text>
        </View>

        {order.hired_resources_detail?.map((res: any, idx: number) => {
          const latestRate = res?.resource_rate?.at(-1)?.client_rate ?? 0;
          const resourceDetails = avialableRes.find(
            (r) => r.id === res.resource_id,
          );
          return (
            <View
              key={res.resource_id ?? idx}
              className="border-t border-gray-100 py-4"
            >
              <Pressable
                onPress={() =>
                  setExpandedResource(expandedResource === idx ? null : idx)
                }
                className="flex-row justify-between items-center"
              >
                <View>
                  <Text className="font-bold">
                    R#{String(res.resource_id).padStart(6, "0")}
                  </Text>
                  <Text className="text-gray-400 text-xs">
                    {resourceDetails?.primary_skills
                      ?.map((p) => p.name)
                      .join(",") || "N/A"}
                  </Text>
                </View>
                <View className="flex-row items-center">
                  <View className="items-end mr-2">
                    <Text className="font-bold">${latestRate}</Text>
                    <Text className="text-gray-400 text-xs">₹2341</Text>
                  </View>
                  <MaterialIcons
                    name={
                      expandedResource === idx
                        ? "keyboard-arrow-up"
                        : "keyboard-arrow-down"
                    }
                    size={24}
                    color={colors.primary}
                  />
                </View>
              </Pressable>

              {expandedResource === idx && (
                <View className="mt-4 gap-y-2">
                  <View className="flex-row justify-between">
                    <View>
                      <Text className="text-gray-400 text-xs">SAC Code</Text>
                      <Text className="font-medium">
                        {resourceDetails?.hns_code}
                      </Text>
                    </View>
                    <View className="items-end">
                      <Text className="text-gray-400 text-xs">Experience</Text>
                      <Text className="font-medium">
                        {resourceDetails?.total_experience} years
                      </Text>
                    </View>
                  </View>
                  {/* ... Add Start/End Date, Skill, Dept, Project fields here mimicking your JSON map ... */}
                  <View className="flex-row justify-between">
                    <View>
                      <Text className="text-gray-400 text-xs">Start Date</Text>
                      <Text className="font-medium">
                        {res?.po_date?.[0]?.start_date ?? "N/A"}
                      </Text>
                    </View>
                    <View className="items-end">
                      <Text className="text-gray-400 text-xs">End Date</Text>
                      <Text className="font-medium">
                        {res?.po_date?.[0]?.end_date ?? "N/A"}
                      </Text>
                    </View>
                  </View>

                  <View className={`flex-row justify-between items-center`}>
                    <View>
                      <Text className="text-gray-400 text-xs">
                        Department Name
                      </Text>
                      <Text className="font-medium">
                        {res.department_name || "N/A"}
                      </Text>
                    </View>

                    <View className="items-end">
                      <Text className="text-gray-400 text-xs">
                        Project Name
                      </Text>
                      <Text className="font-medium">
                        {res.project_name || "N/A"}
                      </Text>
                    </View>
                  </View>

                  <View>
                    <Text className="text-gray-400 text-xs">Skills</Text>
                    <Text>
                      {resourceDetails?.skills?.map((s) => s.name).join(",") ||
                        "N/A"}
                    </Text>
                  </View>
                </View>
              )}
            </View>
          );
        })}
      </View>

      {/* --- NOTE SECTION --- */}

      <View className="border border-gray-200 rounded-xl p-4 mb-4">
        <Text className="font-bold mb-2">Note For Purchase Order</Text>
        <TextInput
          placeholder="10%"
          value={order?.note_for_procurement || undefined}
          multiline
          className="border border-gray-200 rounded-lg p-3 h-14. text-start"
          style={{ textAlignVertical: "top" }}
          editable={false}
        />
      </View>

      {/* --- PROGRESS STEPPER SECTION --- */}
      <View className="border border-gray-200 rounded-xl p-4. mb-4 relative">
        {/* <View
          style={{
            position: "absolute",
            left: 31,
            top: 40,
            bottom: 60,
            width: 2,
            backgroundColor: "#E5E7EB",
            zIndex: -1,
          }}
        />
        <View
          style={{
            position: "absolute",
            left: 31,
            top: 40,
            width: 2,
            backgroundColor: "#22C55E",
            zIndex: -1,
            height:
              currentStep > 1
                ? `${Math.min(((currentStep - 1) / (steps.length - 1)) * 88, 88)}%`
                : 0,
          }}
        /> */}

        {/* https://s3.ap-south-1.amazonaws.com/techbench.in/sow_document/Itachi%20Uchiha%20Cool%20Wallpapers.jpeg */}

        {order.sow_docs.length > 0 && order.po_docs.length > 0 && (
          <>
            <DocumentHistoryTable
              sow_docs={order.sow_docs}
              po_docs={order.po_docs}
            />
          </>
        )}
      </View>

      {order.procurement_approval === null ? (
        <>
          {steps.map((step) => {
            const isCompleted = currentStep > step.id;
            const isCurrent = currentStep === step.id;

            return (
              <View key={step.id} className="mb-6 px-4">
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center">
                    <View
                      className={`w-9 h-9 rounded-full items-center justify-center ${isCompleted ? "bg-green-600" : isCurrent ? "bg-Primary" : "bg-gray-400"}`}
                    >
                      {isCompleted ? (
                        <MaterialIcons name="check" size={20} color="white" />
                      ) : (
                        <Text className="text-white font-bold">{step.id}</Text>
                      )}
                    </View>
                    <Text
                      className={`ml-3 font-semibold ${isCompleted || isCurrent ? "text-black" : "text-gray-400"}`}
                    >
                      {step.title}
                    </Text>
                  </View>
                  {isCompleted && (
                    <MaterialCommunityIcons
                      name="check-decagram"
                      size={20}
                      color="#22C55E"
                    />
                  )}
                </View>

                {isCurrent && (
                  <View className="ml-12 mt-4">
                    {step.id === 3 ? (
                      <>
                        <StepInputField
                          title="Enter purchase Id"
                          value={purchaseOrderId}
                          onChangeText={handleUpdatePOid}
                        />

                        <View
                          className={`flex-row items-center justify-between`}
                        >
                          <Pressable
                            className={`w-[25%] h-8 rounded-md bg-Primary border border-Primary items-center justify-center`}
                            // onPress={() => {
                            //   setCurrentStep(2);
                            //   setPurchaseOrderId("");
                            // }}
                            onPress={() => {
                              goBack();
                              setPurchaseOrderId("");
                            }}
                          >
                            <Text
                              className={`text-white text-sm ${getBoldPlatForm("semibold")}`}
                            >
                              Back
                            </Text>
                          </Pressable>

                          <Pressable
                            className={`w-[25%] h-8 rounded-md bg-Primary border border-Primary items-center justify-center self-end`}
                            // onPress={() => setCurrentStep(4)}
                            onPress={() => {
                              if (!purchaseOrderId.trim()) return;

                              goNext();
                            }}
                          >
                            <Text
                              className={`text-white text-sm ${getSemiBoldPlatForm("semibold")}`}
                            >
                              Next
                            </Text>
                          </Pressable>
                        </View>
                      </>
                    ) : (
                      <>
                        {step.id === 5 && (
                          <>
                            <View
                              className={`mb-2 flex flex-row items-center gap-2`}
                            >
                              <Pressable
                                onPress={() => {
                                  if (!termsAccepted) setShowTermsModal(true);
                                  else setTermAccepted(false);
                                  // setTermAccepted((prev) => !prev)
                                }}
                              >
                                {/* {termsAccepted ? (
                                <MaterialCommunityIcons
                                  name="checkbox-marked"
                                  size={16}
                                  color={colors.primary}
                                />
                              ) : (
                                <MaterialCommunityIcons
                                  name="checkbox-blank-outline"
                                  size={16}
                                  color={colors.Gray.ashGray}
                                />
                              )} */}

                                <MaterialCommunityIcons
                                  name={
                                    termsAccepted
                                      ? "checkbox-marked"
                                      : "checkbox-blank-outline"
                                  }
                                  size={16}
                                  color={
                                    termsAccepted
                                      ? colors.primary
                                      : colors.Gray.ashGray
                                  }
                                />
                              </Pressable>

                              <Text
                                className={` ${termsAccepted === true ? "text-blue-linkColor" : "text-Gray-ashGray"} underline`}
                              >
                                Accept the{" "}
                                <Text
                                  className={`${termsAccepted === true ? "text-blue-linkColor" : "text-Gray-ashGray"} underline`}
                                  onPress={() => setShowTermsModal(true)}
                                >
                                  Terms and Condition
                                </Text>
                              </Text>
                            </View>
                          </>
                        )}
                        <StepButton
                          title={step.title}
                          disabled={step.id === 5 && !termsAccepted}
                          onClick={() => {
                            if (step.id === 5 && !termsAccepted) return;
                            if (step.id === 1) {
                              generateSow();
                            } else if (step.id === 2) {
                              uploadSow();
                            } else if (step.id === 4) {
                              uploadPurchaseOrder();
                            } else {
                              CompleteSowPO();
                            }
                          }}
                        />

                        {/* <View
                        className={`flex-row items-center justify-between mt-2`}
                      > */}
                        {step.id === 2 && uploadedSOW && (
                          <>
                            <Text className={"text-green-600 text-xs mt-1"}>
                              {uploadedSOW.name}
                            </Text>
                          </>
                        )}

                        {step.id === 4 && !!uploadedPo && (
                          <>
                            <Text>{uploadedPo.name}</Text>
                          </>
                        )}

                        {step.id !== 1 && (
                          <Pressable
                            className={`w-[25%] h-8 rounded-md bg-white border border-Primary items-center justify-center self-end mt-2`}
                            onPress={() => {
                              goBack();
                              if (step.id === 2) {
                                setUploadedSOW(null);
                              } else if (step.id === 4) {
                                setUploadedPO(null);
                              }
                            }}
                          >
                            <Text
                              className={`text-Primary text-sm ${getSemiBoldPlatForm("semibold")}`}
                            >
                              Back
                            </Text>
                          </Pressable>
                        )}

                        {/* <Pressable
                          className={`w-[25%] h-8 rounded-md bg-white border border-Primary items-center justify-center self-end`}
                          onPress={goNext}
                        >
                          <Text
                            className={`text-Primary text-sm ${getBoldPlatForm("semibold")}`}
                          >
                            Next
                          </Text>
                        </Pressable> */}
                        {/* </View> */}
                      </>
                    )}
                  </View>
                )}
              </View>
            );
          })}
          {/* --- BOTTOM ACTIONS --- */}
          <CustomButton
            title="Reject"
            containerClassName="bg-white border border-red-500 mb-10 h-12"
            textClassName="text-red-500"
            onPress={() => {
              setRejectPopUp(true);
              console.log("Clicked Reject Pop up");
            }}
          />
        </>
      ) : order.procurement_approval === true ? (
        <View className={`mb-2 flex-col gap-2`}>
          <Text
            className={`${getRegularPlatForm} text-base text-black-chineseBlack`}
          >
            Purchase Order ID
          </Text>
          <TextInput
            value={order.reference_id || undefined}
            placeholderTextColor={colors.Gray.dustGray}
            className="border border-Gray-dustGray rounded-lg p-3 h-14. text-start text-Gray-dustGray "
            style={{ textAlignVertical: "top" }}
            editable={false}
          />

          <View className={`flex-row items-center justify-between`}>
            <CustomButton
              title="Download SOW"
              containerClassName="border border-purple-vibrantPurple bg-white w-[49%] rounded-md"
              textClassName="text-purple-vibrantPurple"
            />
            <CustomButton
              title="Download PO"
              containerClassName="border border-purple-vibrantPurple bg-white w-[49%] rounded-md"
              textClassName="text-purple-vibrantPurple"
            />
          </View>
        </View>
      ) : (
        <>
          <View>
            <Text>Rejected Reason</Text>
            <TextInput
              value={order.note_for_poc_rejection || "N/A"}
              placeholderTextColor={colors.Gray.dustGray}
              className="border border-Gray-dustGray rounded-lg p-3 h-14. text-start text-Gray-dustGray "
              style={{ textAlignVertical: "top" }}
              editable={false}
            />
          </View>
        </>
      )}

      {/** Terms and Condition Pop up */}
      <CustomModalPopUp
        visible={showTermsModal}
        onClose={() => setShowTermsModal(false)}
      >
        <TermsScreen
          onAccept={() => {
            setTermAccepted(true);
            setShowTermsModal(false);
          }}
          onDecline={() => setShowTermsModal(false)}
        />
      </CustomModalPopUp>

      <Modal
        visible={openRejectPopUp}
        onRequestClose={() => setRejectPopUp(false)}
      >
        <MainLayout className={`items-center justify-center`}>
          <TextInput
            value={rejectReason}
            placeholder="Enter the reason"
            placeholderTextColor={colors.Gray.dustGray}
            className="border border-Gray-dustGray rounded-lg p-3 h-14. text-start text-Gray-dustGray "
            style={{ textAlignVertical: "top" }}
            onChangeText={(txt: string) => setRejectReason(txt)}
          />

          <CustomButton
            title="Reject"
            containerClassName="bg-white border border-red-500 mb-10 h-12"
            textClassName="text-red-500"
            onPress={rejectPOC}
          />
        </MainLayout>
      </Modal>
    </ScrollView>
  );
};

export default ProcurementDetails;

const StepButton = ({
  title,
  onClick,
  disabled = false,
}: {
  title: string;
  onClick: () => void;
  disabled?: boolean;
}) => {
  return (
    <CustomButton
      title={title}
      onPress={onClick}
      disabled={disabled}
      containerClassName={`bg-Primary h-12 w-full ${disabled ? "bg-Gray-ashGray" : "bg-Primary"}`}
      textClassName={`${disabled ? "text-Gray-ashShadeGray" : "text-white"}`}
    />
  );
};

const StepInputField = ({
  title,
  value,
  onChangeText,
}: {
  title: string;
  value: string;
  onChangeText: (val: string) => void;
}) => {
  return (
    <TextInput
      placeholder={title}
      value={value}
      onChangeText={onChangeText}
      className={`h-12 border border-Primary bg-white w-full rounded-md mb-2`}
    />
  );
};
