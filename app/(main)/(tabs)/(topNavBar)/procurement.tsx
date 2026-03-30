import {
  View,
  Text,
  ScrollView,
  Pressable,
  TouchableOpacity,
} from "react-native";
import React, { useEffect, useState } from "react";
import procurement_details from "../../../../src/json/procurementOrderDefaultData.json";
import MainLayout from "@/src/components/mainContentComponents/mainLayout";
import CustomCardLayout from "@/src/components/globalComponents/customCardLayout";
import { MaterialIcons } from "@expo/vector-icons";
import { getBoldPlatForm, getRegularPlatForm } from "@/src/utils/platform";
import { colors } from "@/src/constants/colors";
import ProcurementDetails from "@/src/components/(procurementData)/procurementDetails";
import formatError from "@/src/utils/formatError";
import api from "@/src/api/axios";
import {
  clientProcurementType,
  hiredresourcerate,
} from "@/src/interface/search.interface";
import { format } from "date-fns";

interface ManagerProp {
  id: number;
  name: string;
}

const Procurement = () => {
  // const [statusFilter, setStatusFilter] = useState("Filter by Status");
  // const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [selectedOrder, setSelectedOrder] =
    useState<clientProcurementType | null>(null); // Track selected POC

  const [activeStatus, setActiveStatus] = useState("All"); //
  const [managerName, setManagername] = useState<ManagerProp[]>([]);

  const [procurementGetData, setProcurementGetData] = useState<
    clientProcurementType[]
  >([]);

  const handleGetManagerName = async () => {
    try {
      const res = await api.get(
        "/apigateway/sub_user/?scope=descendants&include_self=true",
      );
      console.log("Available Manager Name in Procurement: ", res);
      setManagername(res.data);
    } catch (error) {
      formatError(error);
      console.log("Manager Name in Procurement field: ", formatError);
    }
  };

  const managerNameDisplay = procurementGetData.map((po) => {
    const manager = managerName.find((m: any) => m.id === po.manager_id);
    return manager ? manager.name : "N/A";
  });

  const calculateAverage = (resources: hiredresourcerate[]) => {
    const total = resources.reduce((acc, resource) => {
      return acc + (resource?.client_rate || 0);
    }, 0);

    return resources.length > 0 ? total / resources.length : 0;
  };

  // const avgRate = procurementGetData.map((po) => {
  //   return calculateAverage(po.hired_resources_detail);
  // });

  const handleGetProcurement = async () => {
    try {
      const res = await api.get("/api/purchaseorder/");
      console.log("Procurement Get Response Status: ", res);
      setProcurementGetData(res.data);
    } catch (error) {
      formatError(error);
      console.log("Procurement Get Error: ", formatError);
    }
  };

  useEffect(() => {
    handleGetProcurement();
    handleGetManagerName();
  }, []);

  const statusOptions = [
    "All",
    "Approved",
    "Pending",
    "Rejected",
    "Pending Revision",
    "Sent for Review",
  ];

  if (selectedOrder) {
    return (
      <MainLayout>
        <ProcurementDetails
          order={selectedOrder}
          onBack={() => setSelectedOrder(null)}
          setOrder={setSelectedOrder}
        />
      </MainLayout>
    );
  }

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
      case "Sent For Review":
        return {
          bg: "bg-yellow-50",
          text: "text-yellow-400",
          border: "border-yellow-400",
        }; // yellow
      case "Pending Revision":
        return {
          bg: "bg-red-50",
          text: "text-red-400",
          border: "border-red-400",
        }; // red
      default:
        return {
          bg: "bg-purple-100",
          text: "text-Primary",
          border: "border-Primary",
        };
    }
  };

  // --- Filtering Logic ---
  const filteredData = procurementGetData
    .filter((po) => {
      switch (activeStatus) {
        case "All":
          return true;
        case "Approved":
          return po.procurement_approval === true;
        case "Rejected":
          return po.procurement_approval === false;
        case "Sent For Review":
          return (
            po.procurement_approval === null &&
            po.sent_for_review_reason !== null
          );
        case "Pending":
          return po.procurement_approval === null;
        default:
          break;
      }
    })
    .sort((a, b) => b.id - a.id);

  const handleStatusChange = (status: string) => {
    setActiveStatus(status);
  };

  return (
    <MainLayout>
      {/** Filter by Status Dropdown */}
      {/* <View className="z-50 mt-2 mb-2 relative">
        <Pressable
          onPress={() => setShowStatusDropdown(!showStatusDropdown)}
          className="flex-row justify-between items-center border border-Gray-neutralGray rounded-lg h-12 px-4 bg-white"
        >
          <Text className={`${getRegularPlatForm} text-black-chineseBlack`}>
            {statusFilter}
          </Text>
          <MaterialIcons
            name={
              showStatusDropdown ? "keyboard-arrow-up" : "keyboard-arrow-down"
            }
            size={24}
            color={colors.Gray.ashShadeGray}
          />
        </Pressable>

        {showStatusDropdown && (
          <View className="absolute top-14 left-4 right-4 bg-white border border-Gray-neutralGray rounded-lg shadow-lg z-50">
            {statusOptions.map((option, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => {
                  setStatusFilter(option);
                  setShowStatusDropdown(false);
                }}
                className={`p-4 ${index !== statusOptions.length - 1 ? "border-b border-gray-100" : ""}`}
              >
                <Text
                  className={`${getRegularPlatForm} text-black-chineseBlack`}
                >
                  {option}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View> */}

      <View className="mt-4 mb-2">
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          // contentContainerStyle={{ paddingHorizontal: 16 }}
        >
          {[
            "All",
            "Approved",
            "Rejected",
            "Pending",
            "Sent For Review",
            "Pending Revision",
          ].map((status) => {
            const isActive = activeStatus === status;
            const statusStyles = getStatusColors(status, isActive);
            return (
              <Pressable
                key={status}
                onPress={() => handleStatusChange(status)}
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

      {/** Default Card Data: */}
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className={`w-full bg-pink-300. flex-1 gap-2 mt-2 mb-2`}>
          {filteredData.map((po, indx) => {
            const avgRate = calculateAverage(
              po.hired_resources_detail
                ?.map((r) => r.resource_rate?.at(-1))
                .filter((r) => !!r),
            );
            return (
              <CustomCardLayout key={indx}>
                {/** Header Info with forward button */}
                <Pressable
                  className={`flex-row justify-between items-center`}
                  onPress={() => setSelectedOrder(po)}
                >
                  <Text
                    className={`${getBoldPlatForm("medium")} text-base text-Primary`}
                  >
                    POC#0000{po.id}
                  </Text>
                  <MaterialIcons
                    name="keyboard-arrow-right"
                    size={20}
                    color={colors.primary}
                  />
                </Pressable>

                {/** Purchase Order Id */}
                <View className={`flex-row justify-between items-center`}>
                  <Text
                    className={`${getRegularPlatForm} text-sm text-Gray-ashShadeGray`}
                  >
                    Purchase Order Id
                  </Text>
                  <Text
                    className={`${getRegularPlatForm} text-sm text-black-black`}
                  >
                    {po.reference_id}
                  </Text>
                </View>

                {/** Resources Data */}
                <View className={`flex-row justify-between items-center`}>
                  <Text
                    className={`${getRegularPlatForm} text-sm text-Gray-ashShadeGray`}
                  >
                    Resources
                  </Text>
                  <Text
                    className={`${getRegularPlatForm} text-sm text-black-black`}
                  >
                    {po.hired_resources_detail?.length} Resources
                  </Text>
                </View>

                {/** Rate/Hour Section */}
                <View className={`flex-row justify-between items-center`}>
                  <Text
                    className={`${getRegularPlatForm} text-sm text-Gray-ashShadeGray`}
                  >
                    Rate/Hour
                  </Text>
                  <Text
                    className={`${getBoldPlatForm("bold")} text-base text-Primary`}
                  >
                    $ {avgRate ? `${avgRate.toFixed(2)}` : 0}
                    <Text
                      className={`text-xs text-black-black ${getRegularPlatForm}`}
                    >
                      {/* (INR.{po.rate_per_hour.inr}) */}
                    </Text>
                  </Text>
                </View>

                {/** Requested By Section */}
                <View className={`flex-row justify-between items-center`}>
                  <Text
                    className={`${getRegularPlatForm} text-sm text-Gray-ashShadeGray`}
                  >
                    Requested By
                  </Text>
                  <Text
                    className={`${getRegularPlatForm} text-sm text-black-black`}
                  >
                    {managerNameDisplay[indx]}
                  </Text>
                </View>

                {/** Requested On Section */}
                <View className={`flex-row justify-between items-center`}>
                  <Text
                    className={`${getRegularPlatForm} text-sm text-Gray-ashShadeGray`}
                  >
                    Requested On
                  </Text>
                  <Text
                    className={`${getRegularPlatForm} text-sm text-black-black`}
                  >
                    {format(new Date(po.created_date_time), "dd-MM-yyyy")}
                  </Text>
                </View>

                {/** Start Date Section */}
                <View className={`flex-row justify-between items-center`}>
                  <Text
                    className={`${getRegularPlatForm} text-sm text-Gray-ashShadeGray`}
                  >
                    Start Date
                  </Text>
                  <Text
                    className={`${getRegularPlatForm} text-sm text-black-black`}
                  >
                    {format(new Date(po.start_date), "dd-MM-yyyy")}
                  </Text>
                </View>

                {/** End Date Section */}
                <View className={`flex-row justify-between items-center`}>
                  <Text
                    className={`${getRegularPlatForm} text-sm text-Gray-ashShadeGray`}
                  >
                    End Date
                  </Text>
                  <Text
                    className={`${getRegularPlatForm} text-sm text-black-black`}
                  >
                    {format(new Date(po.end_date), "dd-MM-yyyy")}
                  </Text>
                </View>

                {/** Department Section */}
                <View className={`flex-row justify-between items-center`}>
                  <Text
                    className={`${getRegularPlatForm} text-sm text-Gray-ashShadeGray w-[30%]`}
                  >
                    Department
                  </Text>
                  <Text
                    className={`${getRegularPlatForm} text-sm text-wrap text-black-black w-[65%] text-right`}
                  >
                    {po.hired_resources_detail
                      ?.map((d) => d.department_name)
                      ?.filter((name): name is string => !!name)
                      ?.join(",") || "N/A"}
                  </Text>
                </View>

                {/** Project Name Section */}
                <View className={`flex-row justify-between items-center`}>
                  <Text
                    className={`${getRegularPlatForm} text-sm text-Gray-ashShadeGray w-[30%]`}
                  >
                    Project Name
                  </Text>
                  <Text
                    className={`${getRegularPlatForm} text-sm text-wrap text-black-black w-[65%] text-right`}
                  >
                    {po.hired_resources_detail
                      ?.map((p) => p.project_name)
                      ?.filter((name): name is string => !!name)
                      ?.join(",") || "N/A"}
                  </Text>
                </View>

                {/** Button/Status Based Section */}

                <View className={`flex-row justify-between items-center`}>
                  {/** Procurement Status */}
                  <View>
                    <View
                      className={` ${po.procurement_approval === null ? "bg-yellow-100" : po.procurement_approval === true ? "bg-green-veryLightGreen" : po.procurement_approval === false ? "bg-red-100" : po.sent_for_review_reason ? " bg-yellow-50" : ""} rounded-3xl h-8 items-center justify-center`}
                    >
                      <Text
                        // className={`text-green-green`}
                        className={`${po.procurement_approval === null ? "text-yellow-600" : po.procurement_approval === true ? "text-green-600" : po.procurement_approval === false ? "text-red-600" : po.sent_for_review_reason ? " text-yellow-400" : ""}`}
                      >
                        {/* {getProcurementStatus(po)} */}
                        {po.procurement_approval === true
                          ? "Approved"
                          : po.procurement_approval === false
                            ? "Rejected"
                            : po.procurement_approval === null &&
                                po.sent_for_review_reason !== null
                              ? "Sent For Review"
                              : // : po.revised_procurement_approval !== null
                                //   ? "Pending Revision"
                                "Pending"}
                      </Text>
                    </View>
                    <Text
                      className={`${getRegularPlatForm} text-sm text-Gray-ashShadeGray`}
                    >
                      Procurement Status
                    </Text>
                  </View>

                  {/** Purchase Status */}

                  <View>
                    <View
                      className={` ${po.approve === null ? "bg-yellow-100" : po.approve === true ? "bg-green-veryLightGreen" : po.approve === false ? "bg-red-veryLightRed" : ""} rounded-3xl h-8 items-center justify-center`}
                    >
                      <Text
                        // className={`text-red-red`}
                        className={`${po.approve === null ? "text-yellow-600" : po.approve === true ? "text-green-600" : po.approve === false ? "text-red-600" : ""}`}
                      >
                        {/* {getPurchaseOrderStatus(po)} */}

                        {po.approve === true
                          ? "Approved"
                          : po.approve === false
                            ? "Rejected"
                            : // : po.sent_for_review_reason !== null
                              // ? "Sent For Review"
                              // : po.revised_procurement_approval !== null
                              //   ? "Pending Revision"
                              "Pending"}
                      </Text>
                    </View>

                    <Text
                      className={`${getRegularPlatForm} text-sm text-Gray-ashShadeGray`}
                    >
                      Purchase Order Status
                    </Text>
                  </View>
                </View>
              </CustomCardLayout>
            );
          })}
        </View>
      </ScrollView>
    </MainLayout>
  );
};

export default Procurement;
