import {
  View,
  Text,
  Pressable,
  TouchableOpacity,
  ScrollView,
  Modal,
} from "react-native";
import React, { useEffect, useState } from "react";
import { getBoldPlatForm, getRegularPlatForm } from "@/src/utils/platform";
import { colors } from "@/src/constants/colors";
import MainLayout from "@/src/components/mainContentComponents/mainLayout";
import { MaterialIcons } from "@expo/vector-icons";
import CustomCardLayout from "@/src/components/globalComponents/customCardLayout";
import purchaseOrder_details from "../../../../src/json/purchaseOrderDefaultData.json";
import PurchaseOrderDetail from "@/src/components/(purchaseOrderData)/PurchaseOrderDetail";
import CustomModalPopUp from "@/src/components/globalComponents/customModalPopUp";
import EscalationPopup from "@/src/components/(purchaseOrderData)/EscalationPopup";
import DateChangePopup from "@/src/components/(purchaseOrderData)/DateChangePopup";
import RateChangePopup from "@/src/components/(purchaseOrderData)/RateChangePopup";
import formatError from "@/src/utils/formatError";
import api from "@/src/api/axios";
import {
  clientProcurementType,
  hiredresourcerate,
  ResourceAvailable,
} from "@/src/interface/search.interface";
import { format, isBefore, isPast } from "date-fns";
import { API_ROUTES } from "@/src/config/api-routes";

const PurchaseOrder = () => {
  const [selectedOrder, setSelectedOrder] =
    useState<clientProcurementType | null>(null);
  const [escalationVisible, setEscalationVisible] = useState(false);
  const [targetResource, setTargetResource] = useState<number | null>(null);
  // --- States ---
  const [activeTopTab, setActiveTopTab] = useState("Purchase Order Details"); //
  const [activeStatus, setActiveStatus] = useState("All"); //

  const statusOptions = ["All", "Approved", "Pending", "Rejected", "Completed"];

  const [datePopupVisible, setDatePopupVisible] = useState(false);
  const [ratePopupVisible, setRatePopupVisible] = useState(false);

  const [getPurchaseOrder, setGetPurchaseOrder] = useState<
    clientProcurementType[]
  >([]);

  const calculateAvergae = (res: hiredresourcerate[]) => {
    const total = res.reduce((acc, resource) => {
      return acc + (resource?.client_rate || 0);
    }, 0);

    return res.length > 0 ? total / res.length : 0;
  };

  // Helper function to handle dynamic colors for the filter buttons
  const getStatusColors = (status: string, isActive: boolean) => {
    if (!isActive)
      return {
        bg: "bg-white",
        text: "text-gray-400",
        border: "border-gray-200",
      };

    switch (status) {
      case "All":
        return {
          bg: "bg-purple-100",
          text: "text-Primary",
          border: "border-Primary",
        }; // Primary
      case "Approved":
        return {
          bg: "bg-green-100",
          text: "text-green-600",
          border: "border-green-600",
        }; // Green
      case "Pending":
        return {
          bg: "bg-yellow-100",
          text: "text-yellow-600",
          border: "border-yellow-600",
        }; // Yellow
      case "Rejected":
        return {
          bg: "bg-red-100",
          text: "text-red-600",
          border: "border-red-600",
        }; // Red
      case "Completed":
        return {
          bg: "bg-sky-100",
          text: "text-sky-600",
          border: "border-sky-600",
        }; // Sky
      default:
        return {
          bg: "bg-purple-100",
          text: "text-Primary",
          border: "border-Primary",
        };
    }
  };

  const getPurchaseOrderData = async () => {
    try {
      const res = await api.get("/api/purchaseorder/");
      console.log("Get Data of Purchase Order: ", res);
      setGetPurchaseOrder(res.data);
    } catch (error) {
      formatError(error);
      console.log("Purchase Order Get Response Error: ", formatError);
    }
  };

  useEffect(() => {
    getPurchaseOrderData();
  }, []);

  // 1. Navigation Logic: If an order is selected, show detail view
  // if (selectedOrder) {
  //   return (
  //     <MainLayout>
  //       <PurchaseOrderDetail
  //         order={selectedOrder}
  //         onBack={() => setSelectedOrder(null)}
  //         onEscalate={(resId: string) => {
  //           setTargetResource(resId);
  //           setEscalationVisible(true);
  //         }}
  //       />

  //       {/* 2. Escalation Popup Logic */}
  //       {/* <CustomModalPopUp
  //         visible={escalationVisible}
  //         onClose={() => setEscalationVisible(false)}
  //       >
  //         <View className="flex-1 bg-black/40 justify-center items-center">
  //           <EscalationPopup
  //             orderId={selectedOrder.id}
  //             resourceId={targetResource}
  //             onDismiss={() => setEscalationVisible(false)}
  //           />
  //         </View>
  //       </CustomModalPopUp> */}
  //       <Modal visible={escalationVisible} transparent animationType="fade">
  //         <View className="flex-1 bg-black/40 justify-center items-center">
  //           <EscalationPopup
  //             orderId={selectedOrder.id}
  //             resourceId={targetResource}
  //             onDismiss={() => setEscalationVisible(false)}
  //           />
  //         </View>
  //       </Modal>
  //     </MainLayout>
  //   );
  // }

  if (selectedOrder) {
    return (
      <MainLayout>
        <PurchaseOrderDetail
          getPurchaseOrder={getPurchaseOrder}
          order={selectedOrder}
          onBack={() => setSelectedOrder(null)}
          onEscalate={(resId: number) => {
            setTargetResource(resId);
            setEscalationVisible(true);
          }}
          // Pass these new functions down
          onOpenDatePopup={() => setDatePopupVisible(true)}
          onOpenRatePopup={() => setRatePopupVisible(true)}
        />

        {/* Existing Escalation Modal */}
        <Modal visible={escalationVisible} transparent animationType="slide">
          <View
            className="flex-1 bg-black/40 justify-end items-center z-50"
            style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
          >
            {targetResource && (
              <EscalationPopup
                orderId={selectedOrder.id}
                resourceId={targetResource}
                onDismiss={() => {
                  setTargetResource(null);
                  setEscalationVisible(false);
                }}
              />
            )}
          </View>
        </Modal>

        {/* NEW: Date Change Modal */}
        <Modal
          visible={datePopupVisible}
          transparent
          animationType="slide"
          // onClose={() => setDatePopupVisible(false)}
        >
          <View
            className="flex-1 bg-black/40 justify-end items-center z-50"
            style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
          >
            <DateChangePopup
              orderId={selectedOrder.id}
              onDismiss={() => setDatePopupVisible(false)}
            />
          </View>
        </Modal>

        {/* NEW: Rate Change Modal */}
        {/* <CustomModalPopUp
          visible={ratePopupVisible}
          onClose={() => setRatePopupVisible(false)}
        >
          <RateChangePopup
            orderId={selectedOrder.id}
            onDismiss={() => setRatePopupVisible(false)}
          />
        </CustomModalPopUp> */}
        <Modal
          visible={ratePopupVisible}
          transparent
          animationType="slide"
          // onClose={() => setRatePopupVisible(false)}
        >
          <View
            className="flex-1 bg-black/40 justify-end items-center z-50"
            style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
          >
            <RateChangePopup
              orderId={selectedOrder.id}
              onDismiss={() => setRatePopupVisible(false)}
            />
          </View>
        </Modal>
      </MainLayout>
    );
  }

  // --- Filtering Logic ---
  const filteredData = getPurchaseOrder.filter((po) => {
    switch (activeStatus) {
      case "All":
        return true;
      case "Approved":
        return po.approve === true;
      case "Rejected":
        return po.approve === false;
      case "Pending":
        return po.approve === null;
      case "Completed":
        return po.approve === true && isPast(po.end_date);
      default:
        break;
    }
  });

  console.log("filter data: ", filteredData);

  return (
    <MainLayout>
      {/* 1. Top Tab Switcher (Details vs Revise) */}
      <View className="flex-row bg-gray-100 rounded-lg p-1 mx-4. mt-4">
        {["Purchase Order Details", "Revise Purchase Order"].map((tab) => {
          const isActive = activeTopTab === tab;
          return (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTopTab(tab)}
              className={`flex-1 py-3 rounded-md ${isActive ? "bg-Primary" : ""}`}
            >
              <Text
                className={`text-center text-sm ${
                  isActive ? "text-white font-bold" : "text-gray-500"
                }`}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* 2. Horizontal Status Filter */}
      <View className="mt-4 mb-2">
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          // contentContainerStyle={{ paddingHorizontal: 16 }}
        >
          {statusOptions.map((status) => {
            const isActive = activeStatus === status;
            const statusStyles = getStatusColors(status, isActive);
            return (
              <Pressable
                key={status}
                onPress={() => setActiveStatus(status)}
                className={`mr-3 px-6 py-2 rounded-2xl border 
                 ${statusStyles.bg} ${statusStyles.border}
                    `}
              >
                <Text className={`text-sm ${statusStyles.text}`}>{status}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* 3. Filtered Content List */}
      <ScrollView showsVerticalScrollIndicator={false} className="px-4.">
        <View className="gap-4 mt-2 mb-10">
          {filteredData.length > 0 ? (
            filteredData.map((po, indx) => {
              const avgRate = calculateAvergae(
                po.hired_resources_detail
                  ?.map((r) => r.resource_rate?.at(-1))
                  .filter((r) => !!r),
              );
              return (
                <CustomCardLayout key={indx}>
                  {/** Header Info with forward button */}
                  <View className="flex-row justify-between items-center mb-1">
                    <Text
                      className={`${getBoldPlatForm("medium")} text-base text-Primary`}
                    >
                      POC#{String(po.id).padStart(6, "0")}
                    </Text>
                    {/* Trigger navigation on click */}
                    <TouchableOpacity onPress={() => setSelectedOrder(po)}>
                      <MaterialIcons
                        name="keyboard-arrow-right"
                        size={24}
                        color={colors.primary}
                      />
                    </TouchableOpacity>
                    {/* <MaterialIcons
                    name="keyboard-arrow-right"
                    size={20}
                    color={colors.primary}
                  /> */}
                  </View>

                  {/** Data Rows */}
                  {[
                    {
                      label: "Purchase Order ID",
                      value: po.reference_id || "N/A",
                    },
                    {
                      label: "Resources",
                      value: `${po.hired_resources_detail?.length} Resources`,
                    },
                  ].map((row, i) => (
                    <View
                      key={i}
                      className="flex-row justify-between items-center my-0.5"
                    >
                      <Text className="text-sm text-gray-400">{row.label}</Text>
                      <Text className="text-sm text-black">{row.value}</Text>
                    </View>
                  ))}

                  {/** Rate/Hour with Custom Styling */}
                  <View className="flex-row justify-between items-center my-0.5">
                    <Text className="text-sm text-gray-400">Rate/Hour</Text>
                    <Text
                      className={`${getBoldPlatForm("bold")} text-base text-Primary`}
                    >
                      $ {avgRate ? `${avgRate.toFixed(2)}` : 0}{" "}
                      <Text className="text-xs text-gray-500 font-normal">
                        {/* (INR.{po.client_id}) */}
                      </Text>
                    </Text>
                  </View>

                  {/** Remaining Date Rows */}
                  {[
                    {
                      label: "Purchased On",
                      value: format(po.created_date_time, "dd-MM-yyyy"),
                    },
                    {
                      label: "Start Date",
                      value: format(po.start_date, "dd-MM-yyyy"),
                    },
                    {
                      label: "End Date",
                      value: format(po.end_date, "dd-MM-yyyy"),
                    },
                  ].map((row, i) => (
                    <View
                      key={i}
                      className="flex-row justify-between items-center my-0.5"
                    >
                      <Text className="text-sm text-gray-400">{row.label}</Text>
                      <Text className="text-sm text-black">{row.value}</Text>
                    </View>
                  ))}

                  {/** Status Badges Section */}
                  <View className="flex-row justify-between items-center mt-4">
                    <View className="items-center">
                      <View
                        className={`${po.procurement_approval === null ? "bg-yellow-100" : po.procurement_approval === true ? "bg-green-veryLightGreen" : po.procurement_approval === false ? "bg-red-100" : po.sent_for_review_reason ? " bg-yellow-50" : ""} px-6 py-2 rounded-2xl mb-1`}
                      >
                        <Text
                          className={` ${po.procurement_approval === null ? "text-yellow-600" : po.procurement_approval === true ? "text-green-600" : po.procurement_approval === false ? "text-red-600" : po.sent_for_review_reason ? " text-yellow-400" : ""} font-medium`}
                        >
                          {po.procurement_approval === true
                            ? "Approved"
                            : po.procurement_approval === false
                              ? "Rejected"
                              : po.procurement_approval === null &&
                                  po.sent_for_review_reason !== null
                                ? "Sent for a review"
                                : "Pending"}
                        </Text>
                      </View>
                      <Text className="text-[10px] text-gray-400">
                        Procurement Status
                      </Text>
                    </View>

                    <View className="items-center">
                      <View
                        className={`${po.approve === null ? "bg-yellow-100" : po.approve === true ? "bg-green-veryLightGreen" : po.approve === false ? "bg-red-veryLightRed" : ""} px-6 py-2 rounded-2xl mb-1`}
                      >
                        <Text
                          className={`${po.approve === null ? "text-yellow-600" : po.approve === true ? "text-green-600" : po.approve === false ? "text-red-600" : ""} font-medium`}
                        >
                          {po.approve === true
                            ? "Approved"
                            : po.approve === false
                              ? "Rejected"
                              : // : po.procurement_approval === null &&
                                //     po.sent_for_review_reason !== null
                                //   ? "Sent for a review"
                                "Pending"}
                        </Text>
                      </View>
                      <Text className="text-[10px] text-gray-400">
                        Purchase Order Status
                      </Text>
                    </View>
                  </View>
                </CustomCardLayout>
              );
            })
          ) : (
            <View className="items-center py-20">
              <Text className="text-gray-400">
                No {activeStatus} orders found.
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </MainLayout>
  );
};

export default PurchaseOrder;
