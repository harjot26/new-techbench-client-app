import { View, Text, Pressable, ScrollView, FlatList } from "react-native";
import React, { useEffect, useState } from "react";
import InvoicePopup from "./invoicePopup";
import CustomModalPopUp from "../globalComponents/customModalPopUp";
import InvoicePocPopup from "./invoicePocPopup";
import { InvoicesAllDataType } from "@/src/interface/search.interface";
import formatError from "@/src/utils/formatError";
import { API_ROUTES } from "@/src/config/api-routes";
import api from "@/src/api/axios";
import CustomCardLayout from "../globalComponents/customCardLayout";
import { getRegularPlatForm, getSemiBoldPlatForm } from "@/src/utils/platform";
import { format } from "date-fns";
import CustomButton from "../globalComponents/customButton";

const InvoiceData = () => {
  const [isInvoicePopUpVisible, setIsInvoicePopUpVisible] =
    useState<InvoicesAllDataType | null>(null);
  const [isPOCInvoicePopUPVisible, setIsPOCInvoicePopUpVisible] =
    useState(false);

  // UseState for All Invoices Datas:
  const [getAllInvoicesData, setGetAllInvoiceData] = useState<
    InvoicesAllDataType[]
  >([]);

  const [activeStatus, setActiveStatus] = useState("All"); //

  const statusOptions = ["All", "Paid", "Pending", "Conflict"];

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
      case "Paid":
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
      case "Conflict":
        return {
          bg: "bg-red-100",
          text: "text-red-600",
          border: "border-red-600",
        }; // Red
      default:
        return {
          bg: "bg-purple-100",
          text: "text-Primary",
          border: "border-Primary",
        };
    }
  };

  const handleStatusChange = (status: string) => {
    setActiveStatus(status);
  };

  const handleGetInvicesData = async () => {
    try {
      const res = await api.get(API_ROUTES.invoices.client.all);
      console.log("Invoices Get Sucessfull Respone: ", res.data);
      setGetAllInvoiceData(res.data);
    } catch (error) {
      formatError(error);
      console.log("Invoices Get Respone Error: ", formatError);
    }
  };

  useEffect(() => {
    handleGetInvicesData();
  }, []);

  const filteredStatusBasedData = getAllInvoicesData
    .filter((invoice) => {
      switch (activeStatus) {
        case "All":
          return true;
        case "Paid":
          return (
            invoice.confirm_payment === true ||
            (!!invoice.transaction_id && invoice.confirm_payment !== false)
          );
        case "Pending":
          return (
            (invoice.confirm_payment === null ||
              invoice.confirm_payment === undefined) &&
            !invoice.transaction_id
          );
        case "Conflict":
          return (
            invoice.confirm_payment === false ||
            (!!invoice.transaction_id &&
              (invoice.confirm_payment === null ||
                invoice.confirm_payment === undefined))
          );
        default:
          return true;
      }
    })
    .sort((a, b) => b.id - a.id);

  const renderInvoiceItem = ({ item }: { item: InvoicesAllDataType }) => {
    const poc = item.client_purchase_order.id;
    const poId = item.client_purchase_order.reference_id;
    return (
      <CustomCardLayout key={item.id}>
        <View className={` w-full flex-row items-center justify-between`}>
          <View className={`w-[75%] gap-2`}>
            <Pressable
              className={``}
              onPress={() => setIsInvoicePopUpVisible(item)}
            >
              <Text
                className={`text-Primary text-base underline ${getRegularPlatForm}`}
              >
                IV#{String(item.id).padStart(5, "0")}
              </Text>
            </Pressable>

            <Text
              className={`text-Gray-quickSilver text-sm ${getRegularPlatForm}`}
            >
              {item.reference_id}
            </Text>

            <View className={`flex-row gap-2 items-center`}>
              <Pressable
                className={`w-[50%] text-center border border-violet-50 bg-violet-50  rounded-md items-center`}
                onPress={() => setIsPOCInvoicePopUpVisible(true)}
              >
                <Text className={`text-Primary text-sm`}>
                  POC#{String(poc).padStart(6, "0")}
                </Text>
              </Pressable>

              <Text
                className={`text-Gray-ashShadeGray text-sm ${getRegularPlatForm}`}
              >
                {poId}
              </Text>
            </View>
          </View>

          <View className={`w-[25%] gap-2`}>
            <Text
              className={`text-black-chineseBlack text-base ${getSemiBoldPlatForm("semibold")}`}
            >
              ${item.total_invoice_value}
            </Text>

            <Text className={`text-Primary text-xs ${getRegularPlatForm}`}>
              (Something)
            </Text>

            <Text
              className={`text-Gray-ashShadeGray text-sm ${getRegularPlatForm}`}
            >
              {format(item.created_at, "dd-MM-yyyy")}
            </Text>
          </View>
        </View>

        <View className={` w-full flex-row items-center justify-between`}>
          <View
            className={` w-[50%] items-center border rounded-md ${
              item.confirm_payment === null && !item.transaction_id
                ? " border-yellow-100 bg-yellow-100"
                : item.confirm_payment === true ||
                    (item.transaction_id && item.confirm_payment !== false)
                  ? "border-green-veryLightGreen bg-green-veryLightGreen"
                  : item.confirm_payment === false ||
                      (item.transaction_id && item.confirm_payment === false)
                    ? "border-red-veryLightRed bg-red-veryLightRed"
                    : ""
            }`}
          >
            <Text
              className={`text-sm ${
                item.confirm_payment === null && !item.transaction_id
                  ? "text-yellow-600"
                  : item.confirm_payment === true ||
                      (item.transaction_id && item.confirm_payment !== false)
                    ? "text-green-green"
                    : item.confirm_payment === false ||
                        (item.transaction_id && item.confirm_payment === false)
                      ? "text-red-red"
                      : ""
              }`}
            >
              {item.confirm_payment === null && !item.transaction_id
                ? "Payment Pending"
                : item.confirm_payment === true ||
                    (item.transaction_id && item.confirm_payment !== false)
                  ? "Payment Confirmed"
                  : item.confirm_payment === false ||
                      (item.transaction_id && item.confirm_payment === false)
                    ? "Payment Rejected"
                    : ""}
            </Text>
          </View>

          <View className={`w-[35%]`}>
            <CustomButton
              title={
                item.confirm_payment === true ||
                (item.transaction_id && item.confirm_payment !== false)
                  ? "Payment Done"
                  : "Mark Payment"
              }
              textClassName={`${
                item.confirm_payment === true ||
                (item.transaction_id && item.confirm_payment !== false)
                  ? "text-white"
                  : "text-Primary"
              } text-xs`}
              containerClassName={` h-8 px-2 py-2 ${
                item.confirm_payment === true ||
                (item.transaction_id && item.confirm_payment !== false)
                  ? "bg-Primary"
                  : "bg-white border border-Primary"
              }`}
            />
          </View>
        </View>
      </CustomCardLayout>
    );
  };

  return (
    <View className={`flex-1`}>
      <View className="mt-4 mb-2">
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
      </View>

      {/** Invoice Default Data Display:  */}

      {/* <ScrollView showsVerticalScrollIndicator={false}>
        <View className={`w-full flex-1 gap-2 mt-2 mb-2`}>
          {filteredStatusBasedData.map((invoice, indx) => {
            const poc = invoice.client_purchase_order.id;
            const poId = invoice.client_purchase_order.reference_id;

            return (
              <CustomCardLayout key={invoice.id}>
                <View
                  className={` w-full flex-row items-center justify-between`}
                >
                  <View className={`w-[75%] gap-2`}>
                    <Pressable className={``}>
                      <Text
                        className={`text-Primary text-base underline ${getRegularPlatForm}`}
                      >
                        IV#{String(invoice.id).padStart(5, "0")}
                      </Text>
                    </Pressable>

                    <Text
                      className={`text-Gray-quickSilver text-sm ${getRegularPlatForm}`}
                    >
                      {invoice.reference_id}
                    </Text>

                    <View className={`flex-row gap-2 items-center`}>
                      <Text
                        className={`text-Primary text-sm w-[50%] text-center border border-violet-50 bg-violet-50 rounded-md`}
                      >
                        POC#{String(poc).padStart(6, "0")}
                      </Text>

                      <Text
                        className={`text-Gray-ashShadeGray text-sm ${getRegularPlatForm}`}
                      >
                        {poId}
                      </Text>
                    </View>
                  </View>

                  <View className={`w-[25%] gap-2`}>
                    <Text
                      className={`text-black-chineseBlack text-base ${getSemiBoldPlatForm("semibold")}`}
                    >
                      ${invoice.total_invoice_value}
                    </Text>

                    <Text
                      className={`text-Primary text-xs ${getRegularPlatForm}`}
                    >
                      (Something)
                    </Text>

                    <Text
                      className={`text-Gray-ashShadeGray text-sm ${getRegularPlatForm}`}
                    >
                      {format(invoice.created_at, "dd-MM-yyyy")}
                    </Text>
                  </View>
                </View>

                <View
                  className={` w-full flex-row items-center justify-between`}
                >
                  <View
                    className={` w-[50%] items-center border rounded-md ${
                      invoice.confirm_payment === null &&
                      !invoice.transaction_id
                        ? " border-yellow-50 bg-yellow-50"
                        : invoice.confirm_payment === true ||
                            (invoice.transaction_id &&
                              invoice.confirm_payment !== false)
                          ? "border-green-veryLightGreen bg-green-veryLightGreen"
                          : invoice.confirm_payment === false ||
                              (invoice.transaction_id &&
                                invoice.confirm_payment === false)
                            ? "border-red-veryLightRed bg-red-veryLightRed"
                            : ""
                    }`}
                  >
                    <Text
                      className={`text-sm ${
                        invoice.confirm_payment === null &&
                        !invoice.transaction_id
                          ? "text-yellow-600"
                          : invoice.confirm_payment === true ||
                              (invoice.transaction_id &&
                                invoice.confirm_payment !== false)
                            ? "text-green-green"
                            : invoice.confirm_payment === false ||
                                (invoice.transaction_id &&
                                  invoice.confirm_payment === false)
                              ? "text-red-red"
                              : ""
                      }`}
                    >
                      {invoice.confirm_payment === null &&
                      !invoice.transaction_id
                        ? "Payment Pending"
                        : invoice.confirm_payment === true ||
                            (invoice.transaction_id &&
                              invoice.confirm_payment !== false)
                          ? "Payment Confirmed"
                          : invoice.confirm_payment === false ||
                              (invoice.transaction_id &&
                                invoice.confirm_payment === false)
                            ? "Payment Rejected"
                            : ""}
                    </Text>
                  </View>

                  <View className={`w-[35%]`}>
                    <CustomButton
                      title={
                        invoice.confirm_payment === true ||
                        (invoice.transaction_id &&
                          invoice.confirm_payment !== false)
                          ? "Payment Done"
                          : "Mark Payment"
                      }
                      textClassName={`${
                        invoice.confirm_payment === true ||
                        (invoice.transaction_id &&
                          invoice.confirm_payment !== false)
                          ? "text-white"
                          : "text-Primary"
                      } text-xs`}
                      containerClassName={` h-8 px-2 py-2 ${
                        invoice.confirm_payment === true ||
                        (invoice.transaction_id &&
                          invoice.confirm_payment !== false)
                          ? "bg-Primary"
                          : "bg-white border border-Primary"
                      }`}
                    />
                  </View>
                </View>
              </CustomCardLayout>
            );
          })}
        </View>
      </ScrollView> */}

      <FlatList
        data={filteredStatusBasedData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderInvoiceItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: 8, paddingBottom: 20, gap: 8 }}
        ListEmptyComponent={
          <Text className="text-center text-gray-400 mt-8">
            No invoices found
          </Text>
        }
      />

      {/* <Pressable onPress={() => setIsInvoicePopUpVisible(true)}>
        <Text>Invoice Id</Text>
      </Pressable>

      <Pressable onPress={() => setIsPOCInvoicePopUpVisible(true)}>
        <Text>Invoice POC Data</Text>
      </Pressable> */}

      <CustomModalPopUp
        visible={!!isInvoicePopUpVisible}
        onClose={() => setIsInvoicePopUpVisible(null)}
      >
        {isInvoicePopUpVisible && (
          <InvoicePopup invoiceAllData={isInvoicePopUpVisible} />
        )}
      </CustomModalPopUp>

      <CustomModalPopUp
        visible={isPOCInvoicePopUPVisible}
        onClose={() => setIsPOCInvoicePopUpVisible(false)}
      >
        <InvoicePocPopup />
      </CustomModalPopUp>
    </View>
  );
};

export default InvoiceData;
