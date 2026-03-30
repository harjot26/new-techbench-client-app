import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  Pressable,
} from "react-native";
import React, { useEffect, useState } from "react";
import { MaterialIcons } from "@expo/vector-icons";
import CustomButton from "@/src/components/globalComponents/customButton";
import { colors } from "@/src/constants/colors";
import { getRegularPlatForm } from "@/src/utils/platform";
import formatError from "@/src/utils/formatError";
import api from "@/src/api/axios";
import { API_ROUTES } from "@/src/config/api-routes";
import { InvoicesAllDataType } from "@/src/interface/search.interface";
import InvoiceData from "@/src/components/(invoice)/invoiceData";
import MainLayout from "@/src/components/mainContentComponents/mainLayout";

const Invoices = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [statusFilter, setStatusFilter] = useState("Filter by Status");
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [isTdsApplicable, setIsTdsApplicable] = useState(true); // Checkbox state

  // UseState for All Invoices Datas:
  const [getAllInvoicesData, setGetAllInvoiceData] = useState<
    InvoicesAllDataType[]
  >([]);

  // const [activeStatus, setActiveStatus] = useState("All"); //

  // const statusOptions = ["All", "Paid", "Pending", "Conflict"];

  // Helper function to handle dynamic colors for the filter buttons
  // const getStatusColors = (status: string, isActive: boolean) => {
  //   if (!isActive)
  //     return {
  //       bg: "bg-white",
  //       text: "text-gray-400",
  //       border: "border-gray-200",
  //     };

  //   switch (status) {
  //     case "All":
  //       return {
  //         bg: "bg-purple-100",
  //         text: "text-Primary",
  //         border: "border-Primary",
  //       }; // Primary
  //     case "Paid":
  //       return {
  //         bg: "bg-green-100",
  //         text: "text-green-600",
  //         border: "border-green-600",
  //       }; // Green
  //     case "Pending":
  //       return {
  //         bg: "bg-yellow-100",
  //         text: "text-yellow-600",
  //         border: "border-yellow-600",
  //       }; // Yellow
  //     case "Conflict":
  //       return {
  //         bg: "bg-red-100",
  //         text: "text-red-600",
  //         border: "border-red-600",
  //       }; // Red
  //     default:
  //       return {
  //         bg: "bg-purple-100",
  //         text: "text-Primary",
  //         border: "border-Primary",
  //       };
  //   }
  // };

  // const handleStatusChange = (status: string) => {
  //   setActiveStatus(status);
  // };

  // const resources = [
  //   {
  //     name: "Courtney Henry",
  //     week: "23",
  //     hours: "20h",
  //     rate: "$256",
  //     sub: "@129/hr",
  //   },
  //   {
  //     name: "Courtney Henry",
  //     week: "23",
  //     hours: "20h",
  //     rate: "$256",
  //     sub: "@129/hr",
  //   },
  //   {
  //     name: "Courtney Henry",
  //     week: "23",
  //     hours: "20h",
  //     rate: "$256",
  //     sub: "@129/hr",
  //   },
  //   {
  //     name: "Courtney Henry",
  //     week: "23",
  //     hours: "20h",
  //     rate: "$256",
  //     sub: "@129/hr",
  //   },
  //   {
  //     name: "Courtney Henry",
  //     week: "23",
  //     hours: "20h",
  //     rate: "$256",
  //     sub: "@129/hr",
  //   },
  //   {
  //     name: "Courtney Henry",
  //     week: "23",
  //     hours: "20h",
  //     rate: "$256",
  //     sub: "@129/hr",
  //   },
  //   {
  //     name: "Courtney Henry",
  //     week: "23",
  //     hours: "20h",
  //     rate: "$256",
  //     sub: "@129/hr",
  //   },
  //   {
  //     name: "Courtney Henry",
  //     week: "23",
  //     hours: "20h",
  //     rate: "$256",
  //     sub: "@129/hr",
  //   },
  //   {
  //     name: "Courtney Henry",
  //     week: "23",
  //     hours: "20h",
  //     rate: "$256",
  //     sub: "@129/hr",
  //   },
  //   {
  //     name: "Courtney Henry",
  //     week: "23",
  //     hours: "20h",
  //     rate: "$256",
  //     sub: "@129/hr",
  //   },
  // ];

  // Determine how many to show
  // const visibleResources = isExpanded ? resources : resources.slice(0, 3);

  // const handleGetInvicesData = async () => {
  //   try {
  //     const res = await api.get(API_ROUTES.invoices.client.all);
  //     console.log("Invoices Get Sucessfull Respone: ", res.data);
  //     setGetAllInvoiceData(res.data);
  //   } catch (error) {
  //     formatError(error);
  //     console.log("Invoices Get Respone Error: ", formatError);
  //   }
  // };

  // useEffect(() => {
  //   handleGetInvicesData();
  // }, []);

  return (
    // <View className={`bg-white flex-1`}>
    //   {/** Filter by Status Dropdown */}
    //   {/* <View className="z-50 px-4 mt-2 mb-2 relative">
    //     <Pressable
    //       onPress={() => setShowStatusDropdown(!showStatusDropdown)}
    //       className="flex-row justify-between items-center border border-Gray-neutralGray rounded-lg h-12 px-4 bg-white"
    //     >
    //       <Text className={`${getRegularPlatForm} text-black-chineseBlack`}>
    //         {statusFilter}
    //       </Text>
    //       <MaterialIcons
    //         name={
    //           showStatusDropdown ? "keyboard-arrow-up" : "keyboard-arrow-down"
    //         }
    //         size={24}
    //         color={colors.Gray.ashShadeGray}
    //       />
    //     </Pressable>

    //     {showStatusDropdown && (
    //       <View className="absolute top-14 left-4 right-4 bg-white border border-Gray-neutralGray rounded-lg shadow-lg z-50">
    //         {statusOptions.map((option, index) => (
    //           <TouchableOpacity
    //             key={index}
    //             onPress={() => {
    //               setStatusFilter(option);
    //               setShowStatusDropdown(false);
    //             }}
    //             className={`p-4 ${index !== statusOptions.length - 1 ? "border-b border-gray-100" : ""}`}
    //           >
    //             <Text
    //               className={`${getRegularPlatForm} text-black-chineseBlack`}
    //             >
    //               {option}
    //             </Text>
    //           </TouchableOpacity>
    //         ))}
    //       </View>
    //     )}
    //   </View> */}

    //   <View className="mt-4 mb-2 px-4">
    //     <ScrollView
    //       horizontal
    //       showsHorizontalScrollIndicator={false}
    //       // contentContainerStyle={{ paddingHorizontal: 16 }}
    //     >
    //       {statusOptions.map((status) => {
    //         const isActive = activeStatus === status;
    //         const statusStyles = getStatusColors(status, isActive);
    //         return (
    //           <Pressable
    //             key={status}
    //             onPress={() => setActiveStatus(status)}
    //             className={`mr-3 px-6 py-2 rounded-2xl border
    //              ${statusStyles.bg} ${statusStyles.border}
    //                 `}
    //           >
    //             <Text className={`text-sm ${statusStyles.text}`}>{status}</Text>
    //           </Pressable>
    //         );
    //       })}
    //     </ScrollView>
    //   </View>

    //   <ScrollView
    //     showsVerticalScrollIndicator={false}
    //     className="px-4 bg-white "
    //   >
    //     <View
    //       className={`bg-yellow-400. border border-Gray-neutralGray rounded-xl px-2 mt-2`}
    //     >
    //       {/* Header IDs Section */}
    //       <View className="flex-row justify-between items-start mt-4">
    //         <View>
    //           <Text className="text-black font-bold text-lg">
    //             Invoice ID: IC#00023
    //           </Text>
    //           <Text className="text-gray-500 text-sm">
    //             Purchase Order ID{" "}
    //             <Text className="text-Primary font-bold">POC#000054</Text>
    //           </Text>
    //           <Text className="text-gray-400 text-xs mt-1">
    //             Start Date: 09-09-24 End Date: 12-09-24
    //           </Text>
    //         </View>
    //         <MaterialIcons
    //           name="file-download"
    //           size={30}
    //           color={colors.primary}
    //         />
    //       </View>

    //       {/* Grand Total Amount Card (Gradient/Blue) */}
    //       <View className="bg-Primary rounded-2xl p-5 my-4 overflow-hidden relative">
    //         {/* Decorative Wave Shape (simplified with opacity) */}
    //         <View className="absolute -right-10 -top-10 bg-white/10 w-40 h-40 rounded-full" />

    //         <Text className="text-white/80 text-sm">Grand Total Amount</Text>
    //         <Text className="text-white text-4xl font-bold my-2">$5,750</Text>

    //         <View className="flex-row justify-between mt-4 border-t border-white/20 pt-4">
    //           <View>
    //             <Text className="text-white/60 text-xs">Total Base</Text>
    //             <Text className="text-white font-bold">$3,899</Text>
    //           </View>
    //           <View>
    //             <Text className="text-white/60 text-xs">Total Tax</Text>
    //             <Text className="text-white font-bold">$2,899</Text>
    //           </View>
    //           <View>
    //             <Text className="text-white/60 text-xs">Resources</Text>
    //             <Text className="text-white font-bold">8</Text>
    //           </View>
    //         </View>
    //       </View>

    //       {/* Resource Details Section */}
    //       <View className="border border-gray-100 rounded-xl p-4 mb-4">
    //         <View className="flex-row justify-between items-center mb-4">
    //           <View className="flex-row items-center">
    //             <MaterialIcons name="group" size={20} color="black" />
    //             <Text className="ml-2 font-bold">Resource Details</Text>
    //           </View>
    //           <Text className="text-gray-400 text-xs">8 items</Text>
    //         </View>

    //         {visibleResources.map((res, index) => (
    //           <View
    //             key={index}
    //             className="flex-row items-center justify-between mb-4"
    //           >
    //             <View className="flex-row items-center">
    //               <Image
    //                 source={{ uri: "https://via.placeholder.com/40" }}
    //                 className="w-10 h-10 rounded-full"
    //               />
    //               <View className="ml-3">
    //                 <Text className="font-bold text-sm">{res.name}</Text>
    //                 <Text className="text-gray-400 text-xs">
    //                   Week {res.week} {res.hours}
    //                 </Text>
    //               </View>
    //             </View>
    //             <View className="items-end">
    //               <Text className="font-bold">{res.rate}</Text>
    //               <Text className="text-gray-400 text-[10px]">{res.sub}</Text>
    //             </View>
    //           </View>
    //         ))}

    //         {!isExpanded && (
    //           <Text className="text-center text-gray-300 text-xs mb-2">
    //             +5 More Resources
    //           </Text>
    //         )}

    //         <TouchableOpacity
    //           onPress={() => setIsExpanded(!isExpanded)}
    //           className="flex-row justify-center items-center py-2 border-t border-gray-50"
    //         >
    //           <Text className="text-Primary font-bold mr-1">
    //             {isExpanded ? "View Less Details" : "View All Details"}
    //           </Text>
    //           <MaterialIcons
    //             name={isExpanded ? "keyboard-arrow-up" : "keyboard-arrow-down"}
    //             size={20}
    //             color={colors.primary}
    //           />
    //         </TouchableOpacity>
    //       </View>

    //       {/* Tax Summary Section */}
    //       <View className="border border-gray-100 rounded-xl p-4 mb-4">
    //         <View className="flex-row items-center mb-4">
    //           <MaterialIcons name="receipt-long" size={20} color="black" />
    //           <Text className="ml-2 font-bold">Tax Summary</Text>
    //         </View>

    //         <View className="flex-row justify-between mb-2">
    //           <Text className="text-gray-400">Total Base Amount</Text>
    //           <Text className="font-bold">$112334</Text>
    //         </View>
    //         <View className="flex-row justify-between mb-4">
    //           <Text className="text-gray-400">Total Tax (SGCT + CGST)</Text>
    //           <Text className="font-bold">$13234</Text>
    //         </View>
    //         <View className="flex-row justify-between border-t border-gray-50 pt-3">
    //           <Text className="font-bold text-lg">Grand Total</Text>
    //           <Text className="font-bold text-lg">$1234567</Text>
    //         </View>
    //       </View>

    //       {/* TDS Deduction Section (Form Inputs) */}
    //       <View className="bg-gray-50/50 border border-Gray-neutralGray rounded-xl p-4 mb-4">
    //         <View className="flex-row justify-between items-center mb-4">
    //           <Text className="font-bold">TDS Deduction</Text>
    //           {/** Interactive Checkbox */}
    //           <Pressable
    //             onPress={() => setIsTdsApplicable(!isTdsApplicable)}
    //             className="flex-row items-center gap-2"
    //           >
    //             <MaterialIcons
    //               name={
    //                 isTdsApplicable ? "check-box" : "check-box-outline-blank"
    //               }
    //               size={22}
    //               color={
    //                 isTdsApplicable ? colors.primary : colors.Gray.ashShadeGray
    //               }
    //             />
    //             <Text
    //               className={`${getRegularPlatForm} text-xs text-Gray-ashShadeGray`}
    //             >
    //               TDS Applicable
    //             </Text>
    //           </Pressable>
    //         </View>

    //         <View className="flex-row justify-between mb-4">
    //           <View className="w-[48%]">
    //             <Text className="text-xs text-gray-400 mb-1">
    //               TDS Percentage
    //             </Text>
    //             <TextInput
    //               placeholder="10%"
    //               className="bg-white border border-gray-200 rounded-lg p-3"
    //             />
    //           </View>
    //           <View className="w-[48%]">
    //             <Text className="text-xs text-gray-400 mb-1">TDS</Text>
    //             <TextInput
    //               placeholder="2%"
    //               className="bg-white border border-gray-200 rounded-lg p-3"
    //             />
    //           </View>
    //         </View>

    //         <View className="flex-row justify-between mb-6">
    //           <View className="w-[48%]">
    //             <Text className="text-xs text-gray-400 mb-1">
    //               Transaction Date
    //             </Text>
    //             <View className="bg-white border border-gray-200 rounded-lg p-3 flex-row justify-between">
    //               <Text className="text-gray-300">12-02-2026</Text>
    //               <MaterialIcons
    //                 name="calendar-today"
    //                 size={16}
    //                 color={colors.primary}
    //               />
    //             </View>
    //           </View>
    //           <View className="w-[48%]">
    //             <Text className="text-xs text-gray-400 mb-1">
    //               Transaction ID
    //             </Text>
    //             <TextInput
    //               placeholder="123456789"
    //               className="bg-white border border-gray-200 rounded-lg p-3"
    //             />
    //           </View>
    //         </View>

    //         <View className="flex-row justify-between items-center">
    //           <Text className="text-Primary font-bold">Net Payable Amount</Text>
    //           <Text className="text-Primary font-bold text-xl">$12345678</Text>
    //         </View>
    //       </View>
    //       <CustomButton
    //         title="Mark Payment"
    //         containerClassName="bg-white border border-Primary mb-4"
    //         textClassName="text-Primary"
    //       />
    //     </View>
    //   </ScrollView>
    // </View>

    <>
      <MainLayout>
        {/* <View className="mt-4 mb-2">
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {statusOptions.map((s, indx) => {
              const isActive = activeStatus === s;
              const statusStyle = getStatusColors(s, isActive);
              return (
                <Pressable
                  key={indx}
                  className={` mr-3 px-6 py-2 rounded-2xl border ${statusStyle.bg} ${statusStyle.border}`}
                  onPress={() => handleStatusChange(s)}
                >
                  <Text className={`${statusStyle.text}`}>{s}</Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View> */}
        {/* <Text>Invoice Main Parent</Text> */}
        <InvoiceData />
      </MainLayout>
    </>
  );
};

export default Invoices;
