import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  TouchableOpacity,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "@/src/constants/colors";
import { getBoldPlatForm } from "@/src/utils/platform";
import api from "@/src/api/axios";
import { API_ROUTES } from "@/src/config/api-routes";
import formatError from "@/src/utils/formatError";
import {
  clientProcurementType,
  ResourceAvailable,
} from "@/src/interface/search.interface";
import { format, differenceInDays, isFuture } from "date-fns";

interface ManagerProp {
  id: number;
  name: string;
}

const PurchaseOrderDetail = ({
  getPurchaseOrder,
  order,
  onBack,
  onEscalate,
  onOpenDatePopup,
  onOpenRatePopup,
}: {
  getPurchaseOrder: clientProcurementType[];
  order: clientProcurementType;
  onBack: () => void;
  onEscalate: any;
  onOpenDatePopup: any;
  onOpenRatePopup: any;
}) => {
  const [dateChange, setDateChange] = useState(false);
  const [rateChange, setRateChange] = useState(false);
  const [avialRes, setAvialRes] = useState<ResourceAvailable[]>([]);
  const [managerName, setManagername] = useState<ManagerProp[]>([]);

  // const getDifferenceDays = () => {
  //   const countDown = differenceInDays(order.end_date, new Date());

  //   if(countDown >=0 && countDown <= 30  ){

  //       countDown;

  //   }else if(countDown >= 31 && countDown <= 60){
  //     countDown;
  //   }else {
  //     countDown
  //   }

  // }

  useEffect(() => {
    const handleGetManagerName = async () => {
      try {
        const res = await api.get(
          "/apigateway/sub_user/?scope=descendants&include_self=true",
        );
        console.log("Available Manager Name in Purchase Order: ", res);
        setManagername(res.data);
      } catch (error) {
        formatError(error);
        console.log("Manager Name in Purchase order field: ", formatError);
      }
    };
    handleGetManagerName();
  }, []);

  const managerNameDisplay = getPurchaseOrder.map((po) => {
    const manager = managerName.find((m: any) => m.id === po.manager_id);
    return manager ? manager.name : "N/A";
  });

  // Mock data for resources if order.resources is empty
  // const resourceData = order.resources || [
  //   {
  //     id: "R#000123",
  //     status: "Inactive",
  //     sac: "998313",
  //     createdBy: "Bishal",
  //     rate: 129,
  //     inr: 2341,
  //     date: "04-02-2025",
  //     expiry: "8 days",
  //   },
  //   {
  //     id: "R#000124",
  //     status: "Active",
  //     sac: "998313",
  //     createdBy: "Bishal",
  //     rate: 129,
  //     inr: 2341,
  //     date: "04-02-2025",
  //     expiry: "156 days",
  //   },
  // ];

  useEffect(() => {
    const handleGetResourceDetailsForPurchaseorder = async () => {
      try {
        const res = await api.get(
          API_ROUTES.users.resources.bulk_resources(
            order.hired_resources_detail
              .map((r) => r.resource_id.toString())
              .join(","),
          ),
        );
        console.log("Bulk Resource data on Purchase order: ", res);
        setAvialRes(res?.data);
      } catch (error) {
        formatError(error);
        console.log(
          "Bulk resource Error on Purchase Order Page: ",
          formatError,
        );
      }
    };
    handleGetResourceDetailsForPurchaseorder();
  }, [order]);

  return (
    <View className="flex-1 bg-white">
      {/* --- HEADER SECTION --- */}
      <Pressable onPress={onBack} className="flex-row items-center my-4">
        <MaterialIcons name="arrow-back-ios" size={18} color={colors.primary} />
        <Text className={`${getBoldPlatForm("bold")} text-lg ml-2`}>
          Purchase Order Details{" "}
          <Text className="text-Primary">
            (POC#{String(order.id).padStart(6, "0")})
          </Text>
        </Text>
      </Pressable>

      <Text className={`${getBoldPlatForm("medium")} text-sm mb-3`}>
        Request for
      </Text>

      {/* --- CHECKBOXES SECTION --- */}
      <View className="flex-row justify-between mb-6 px-1">
        <TouchableOpacity
          onPress={() => setDateChange(!dateChange)}
          className="flex-row items-center"
        >
          <MaterialIcons
            name={dateChange ? "check-box" : "check-box-outline-blank"}
            size={22}
            color={colors.primary}
          />
          <Text className="ml-2 text-sm text-gray-700">Date change</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setRateChange(!rateChange)}
          className="flex-row items-center"
        >
          <MaterialIcons
            name={rateChange ? "check-box" : "check-box-outline-blank"}
            size={22}
            color={colors.primary}
          />
          <Text className="ml-2 text-sm text-gray-700">Rate change</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
        // className="flex-1 px-4" // Padding added here for the whole screen
      >
        {/* --- RESOURCE CARDS SECTION --- */}
        <View className="w-full flex-1">
          {order.hired_resources_detail.map((res, index: number) => {
            const latestRate = res?.resource_rate?.at(-1)?.client_rate ?? 0;
            const resData = avialRes.find((r) => r.id === res.resource_id);
            const resEndDate = res?.po_date?.at(-1)?.end_date;
            const resStartDate = res?.po_date?.at(-1)?.start_date;

            if (!resEndDate || !resStartDate) {
              return null;
            }
            const countDown = differenceInDays(resEndDate, new Date());
            const didntStart = isFuture(resStartDate);

            return (
              <View
                key={index}
                className="w-full border border-gray-100 rounded-xl p-4 mb-4 bg-white shadow-sm"
              >
                <View className="flex-row justify-between items-center mb-3">
                  <Text className="text-Primary font-bold text-base">
                    R#{String(res.resource_id).padStart(6, "0")}
                  </Text>
                  <View
                    className={`${didntStart || countDown <= 0 ? "bg-red-50" : "bg-green-50"} px-4 py-1 rounded-full`}
                  >
                    <Text
                      className={`${didntStart || countDown <= 0 ? "text-red-500" : "text-green-600"} text-xs font-bold`}
                    >
                      {/* {res.status || "N/A"} */}
                      {didntStart
                        ? "Didn't Start"
                        : countDown <= 0
                          ? "Inactive"
                          : "Active"}
                    </Text>
                  </View>
                </View>

                {/* Data Rows matching design */}
                <View className="flex-row justify-between mb-2">
                  <Text className="text-gray-400 text-xs uppercase">
                    SAC: {resData?.hns_code || "N/A"}
                  </Text>
                  <Text className="text-gray-400 text-xs">
                    Created By:{" "}
                    <Text className="text-gray-800 font-bold">
                      {managerNameDisplay[index]}
                    </Text>
                  </Text>
                </View>

                <View className="flex-row justify-between items-center mb-2">
                  <Text className="text-gray-400 text-xs uppercase">
                    Rate/Hour
                  </Text>
                  <View className={`flex-row justify-between items-center`}>
                    <Text className="text-Primary font-bold text-sm">
                      ${latestRate || "N/A"}{" "}
                      <Text className="text-[10px] text-gray-400 font-normal">
                        {/* (INR.{res.inr || "2341"}) */}
                      </Text>
                    </Text>
                    {/* Show Edit Icon if Rate Change is checked */}
                    {rateChange && (
                      <TouchableOpacity
                        onPress={onOpenRatePopup}
                        className="ml-2"
                      >
                        <MaterialIcons
                          name="edit"
                          size={16}
                          color={colors.primary}
                        />
                      </TouchableOpacity>
                    )}
                  </View>
                </View>

                <View className="flex-row justify-between mb-2">
                  <Text className="text-gray-400 text-xs uppercase">
                    Start Date
                  </Text>
                  <View className="flex-row justify-between items-center">
                    <Text className="text-gray-800 text-xs font-medium">
                      {format(resStartDate ?? "N/A", "dd-MM-yyyy")}
                    </Text>
                    {/* Show Calendar Icon if Date Change is checked */}
                    {dateChange && (
                      <TouchableOpacity
                        onPress={onOpenDatePopup}
                        className="ml-2"
                      >
                        <MaterialIcons
                          name="calendar-today"
                          size={16}
                          color={colors.primary}
                        />
                      </TouchableOpacity>
                    )}
                  </View>
                </View>

                <View className="flex-row justify-between mb-2">
                  <Text className="text-gray-400 text-xs uppercase">
                    End Date
                  </Text>
                  <View className="flex-row justify-between items-center">
                    <Text className="text-gray-800 text-xs font-medium">
                      {format(resEndDate ?? "N/A", "dd-MM-yyyy")}
                    </Text>
                    {/* Show Calendar Icon if Date Change is checked */}
                    {dateChange && (
                      <TouchableOpacity
                        onPress={onOpenDatePopup}
                        className="ml-2"
                      >
                        <MaterialIcons
                          name="calendar-today"
                          size={16}
                          color={colors.primary}
                        />
                      </TouchableOpacity>
                    )}
                  </View>
                </View>

                <View className="flex-row justify-between mb-3">
                  <Text className="text-gray-400 text-xs uppercase">
                    PO Expires
                  </Text>
                  <View
                    className={`${didntStart || countDown < 0 || (countDown >= 0 && countDown <= 30) ? "bg-red-50" : countDown >= 31 && countDown <= 60 ? "bg-yellow-50" : "bg-green-50"} px-5 py-1 rounded-full`}
                  >
                    <Text
                      className={`${didntStart || countDown < 0 || (countDown >= 0 && countDown <= 30) ? "text-red-500" : countDown >= 31 && countDown <= 60 ? "text-yellow-600" : "text-green-600"} text-[10px] font-bold`}
                    >
                      {/* {countDown || "N/A"} */}
                      {/* {countDown >= 0 && countDown <= 30
                        ? countDown
                        : countDown >= 31 && countDown <= 60
                          ? countDown
                          : countDown < 0
                            ? 0
                            : countDown} */}
                      {didntStart
                        ? "Didn't Start"
                        : countDown < 0
                          ? `Completed`
                          : `${countDown} days`}
                    </Text>
                  </View>
                </View>

                {/* Action Button */}
                {!didntStart && countDown > 0 && (
                  <TouchableOpacity
                    onPress={() => onEscalate(res.resource_id)}
                    className="w-full border border-Primary rounded-lg py-3 mt-2 items-center"
                  >
                    <Text className="text-Primary font-bold">Escalate</Text>
                  </TouchableOpacity>
                )}
              </View>
            );
          })}
        </View>
      </ScrollView>
      {/* Dynamic Footer Information */}
      {dateChange && (
        <Text className="text-[11px] text-gray-500 mt-2 ">
          <Text className={`text-red-500`}>*</Text> Date change can be requested
          once the resource has completed{" "}
          <Text className="text-Primary font-bold">2 months</Text> from start
          date, and the purchase order shouldn't expire within{" "}
          <Text className="text-Primary font-bold">30 days</Text>
        </Text>
      )}
      {rateChange && (
        <Text className="text-[11px] text-gray-500 mt-2">
          <Text className={`text-red-500`}>*</Text> Rate change can be requested
          once the resource has completed{" "}
          <Text className="text-Primary font-bold">11 months</Text> from start
          date, and it will take effect after{" "}
          <Text className="text-Primary font-bold">1 month</Text>
        </Text>
      )}
    </View>
  );
};

export default PurchaseOrderDetail;
