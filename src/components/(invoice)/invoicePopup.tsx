import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Pressable,
  ScrollView,
  TextInput,
  useWindowDimensions,
  StyleSheet,
} from "react-native";
import React, { useEffect, useMemo, useState } from "react";
import {
  Feather,
  FontAwesome6,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import { colors } from "@/src/constants/colors";
import CustomButton from "../globalComponents/customButton";
import { getRegularPlatForm, getSemiBoldPlatForm } from "@/src/utils/platform";
import formatError from "@/src/utils/formatError";
import api from "@/src/api/axios";
import { API_ROUTES } from "@/src/config/api-routes";
import {
  InvoicesAllDataType,
  ResourceAvailable,
} from "@/src/interface/search.interface";
import { format, getWeek } from "date-fns";
import pluralize from "pluralize";
import { formatInvoiceID, formatPurchaseOrderID } from "@/src/utils/formatIds";
import { Dropdown } from "react-native-element-dropdown";

const tdsData = [
  { label: "0%", value: "" },
  { label: "2%", value: "" },
  { label: "10%", value: "" },
];

const InvoicePopup = ({
  invoiceAllData,
}: {
  invoiceAllData: InvoicesAllDataType;
}) => {
  const { height: screenHeight } = useWindowDimensions();
  const tdsDeductHeight = Math.min(320, Math.floor(screenHeight * 0.45));
  const [isExpanded, setIsExpanded] = useState(false);
  const [statusFilter, setStatusFilter] = useState("Filter by Status");
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [isTdsApplicable, setIsTdsApplicable] = useState(true); // Checkbox state
  const [avialRes, setAvialRes] = useState<Record<number, ResourceAvailable>>(
    {},
  );
  const [value, setValue] = useState(null);
  const [isFocus, setIsFocus] = useState(false);

  const invoiceDuration = useMemo(() => {
    const findBoundaryDates = (
      dates: string[],
    ): { min_date: Date; max_date: Date } | null => {
      if (dates.length === 0) {
        return null; // Handle empty arrays
      }

      // Convert strings to Date objects
      const parsedDates = dates.map((date) => new Date(date));

      // Find the minimum start date
      const min_date = new Date(
        Math.min(...parsedDates.map((date) => date.getTime())),
      );

      // Find the maximum end date
      const max_date = new Date(
        Math.max(...parsedDates.map((date) => date.getTime())),
      );

      return { min_date, max_date };
    };

    return findBoundaryDates(
      invoiceAllData?.associated_timesheets.map(
        (t) => t.timesheet_detail.date,
      ) || [],
    );
  }, [invoiceAllData]);

  const invoiceTotalAmounts: {
    invoice_amount: number;
    total_tax_amount: number;
    total_invoice_value: number;
  } = useMemo(
    () => ({
      invoice_amount: Number(invoiceAllData.invoice_amount),
      total_tax_amount: invoiceAllData.taxes.reduce((acc, currentTax) => {
        return acc + Number(currentTax.tax_value);
      }, 0),
      total_invoice_value: Number(invoiceAllData.total_invoice_value),
    }),
    [invoiceAllData],
  );

  const resourceTimesheets = useMemo(() => {
    return invoiceAllData.associated_timesheets.reduce(
      (acc, asts) => {
        // existing
        if (acc[asts.resource_id]) {
          const pastdata = acc[asts.resource_id];

          const hours = pastdata.hours + asts.hour;
          const rate = pastdata.rate + asts.associated_rate * asts.hour;

          acc[asts.resource_id] = {
            ...pastdata,
            hours,
            rate,
          };
        }
        // first time
        else {
          const resource_id = asts.resource_id;
          const week_no = getWeek(new Date(asts.timesheet_detail.date));
          const hours = asts.hour;
          const associate_rate = asts.associated_rate;
          const rate = associate_rate * hours;

          acc[resource_id] = {
            resource_id,
            hours,
            rate,
            week_no,
            associate_rate,
          };
        }

        return acc;
      },
      {} as Record<
        number,
        {
          resource_id: number;
          week_no: number;
          hours: number;
          associate_rate: number;
          rate: number;
        }
      >,
    );
  }, [invoiceAllData]);

  // Determine how many to show
  const visibleResources = Object.values(resourceTimesheets);

  useEffect(() => {
    const handleGetResourceDetailsForPurchaseorder = async () => {
      const resourceIds = [
        ...new Set(
          invoiceAllData.associated_timesheets.map((ts) => ts.resource_id),
        ),
      ]?.join(",");

      try {
        const res = await api.get(
          API_ROUTES.users.resources.bulk_resources(resourceIds),
        );
        console.log("Bulk Resource data on Invoice Page: ", res);

        const resourceData: ResourceAvailable[] = res.data;

        const resourceObject = resourceData.reduce(
          (acc, currentRes) => {
            acc[currentRes.id] = currentRes;
            return acc;
          },
          {} as Record<number, ResourceAvailable>,
        );

        setAvialRes(resourceObject);
      } catch (error) {
        formatError(error);
        console.log("Bulk resource Error on Invoice Page: ", formatError);
      }
    };
    handleGetResourceDetailsForPurchaseorder();
  }, [invoiceAllData]);

  console.log("Invoice Data: ", invoiceAllData);

  return (
    <>
      <View className=" flex-1 mb-4">
        <View className={`flex-row items-center gap-2`}>
          <FontAwesome6 name="file-invoice" size={24} color={colors.primary} />

          <Text className="font-bold text-lg">Invoice Pop up</Text>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          className="px-4. bg-white "
        >
          <View
            className={`bg-yellow-400. border border-Gray-neutralGray rounded-xl px-2 mt-2`}
          >
            {/* Header IDs Section */}
            <View className="flex-row w-full items-center mt-2 justify-between">
              <View className={``}>
                <Text
                  className={`text-black-chineseBlack ${getSemiBoldPlatForm("semibold")}`}
                >
                  Invoice ID: {formatInvoiceID(invoiceAllData.id)}
                </Text>
                <Text
                  className={`text-Gray-dustGray text-sm ${getSemiBoldPlatForm("semibold")}`}
                >
                  Purchase Order ID:
                  <Text
                    className={`text-Primary ${getSemiBoldPlatForm("semibold")}`}
                  >
                    {formatPurchaseOrderID(
                      invoiceAllData.client_purchase_order.id,
                      "client",
                    )}
                  </Text>
                </Text>
              </View>

              <MaterialCommunityIcons
                name="file-download-outline"
                size={32}
                color={colors.primary}
              />
            </View>

            <View className={`flex-row items-center gap-2`}>
              <Text
                className={`text-Gray-dustGray text-sm ${getSemiBoldPlatForm("semibold")}`}
              >
                Start Date{" "}
                {invoiceDuration?.min_date &&
                  format(invoiceDuration?.min_date, "dd-MM-yyyy")}
              </Text>
              <Text
                className={`text-Gray-dustGray text-sm ${getSemiBoldPlatForm("semibold")}`}
              >
                End Date{" "}
                {invoiceDuration?.max_date &&
                  format(invoiceDuration?.max_date, "dd-MM-yyyy")}
              </Text>
            </View>

            {/* Grand Total Amount Card (Gradient/Blue) */}
            <View className="bg-Primary rounded-2xl p-5 my-4 overflow-hidden relative">
              {/* Decorative Wave Shape (simplified with opacity) */}
              <View className="absolute -right-10 -top-10 bg-white/10 w-40 h-40 rounded-full" />

              <Text className="text-white/80 text-sm">Grand Total Amount</Text>
              <Text className="text-white text-4xl font-bold my-2">
                ${invoiceTotalAmounts.total_invoice_value}
              </Text>

              <View className="flex-row justify-between mt-4 border-t border-white/20 pt-4">
                <View>
                  <Text className="text-white/60 text-xs">Total Base</Text>
                  <Text className="text-white font-bold">
                    ${invoiceTotalAmounts.invoice_amount}
                  </Text>
                </View>
                <View>
                  <Text className="text-white/60 text-xs">Total Tax</Text>
                  <Text className="text-white font-bold">
                    ${invoiceTotalAmounts.total_tax_amount}
                  </Text>
                </View>
                <View>
                  <Text className="text-white/60 text-xs">Resources</Text>
                  <Text className="text-white font-bold">
                    {Object.keys(avialRes).length}
                  </Text>
                </View>
              </View>
            </View>

            {/* Resource Details Section */}
            <View className="border border-gray-100 rounded-xl p-4 mb-4">
              <View className="flex-row justify-between items-center mb-4">
                <View className="flex-row items-center">
                  <MaterialIcons name="group" size={20} color="black" />
                  <Text className="ml-2 font-bold">Resource Details</Text>
                </View>
                <Text className="text-gray-400 text-xs">
                  {pluralize("item", Object.keys(avialRes).length, true)}
                </Text>
              </View>

              {visibleResources.map((ts) => {
                const { hours, rate, resource_id, week_no, associate_rate } =
                  ts;
                const { name, profile_picture_url } =
                  avialRes[resource_id]?.user ?? {};

                return (
                  <View
                    key={resource_id}
                    className="flex-row items-center justify-between mb-4"
                  >
                    <View className="flex-row items-center">
                      <Image
                        source={{ uri: profile_picture_url }}
                        className="w-10 h-10 rounded-full"
                      />
                      <View className="ml-3">
                        <Text className="font-bold text-sm">{name}</Text>
                        <Text className="text-gray-400 text-xs">
                          Week {week_no} {hours}h
                        </Text>
                      </View>
                    </View>
                    <View className="items-end">
                      <Text className="font-bold">${rate}</Text>
                      <Text className="text-gray-400 text-[10px]">
                        @{associate_rate}/hr
                      </Text>
                    </View>
                  </View>
                );
              })}

              {!isExpanded && (
                <Text className="text-center text-gray-300 text-xs mb-2">
                  +5 More Resources
                </Text>
              )}

              <TouchableOpacity
                onPress={() => setIsExpanded(!isExpanded)}
                className="flex-row justify-center items-center py-2 border-t border-gray-50"
              >
                <Text className="text-Primary font-bold mr-1">
                  {isExpanded ? "View Less Details" : "View All Details"}
                </Text>
                <MaterialIcons
                  name={
                    isExpanded ? "keyboard-arrow-up" : "keyboard-arrow-down"
                  }
                  size={20}
                  color={colors.primary}
                />
              </TouchableOpacity>
            </View>

            {/* Tax Summary Section */}
            <View className="border border-gray-100 rounded-xl p-4 mb-4">
              <View className="flex-row items-center mb-4">
                <MaterialIcons name="receipt-long" size={20} color="black" />
                <Text className="ml-2 font-bold">Tax Summary</Text>
              </View>

              <View className="flex-row justify-between mb-2">
                <Text className="text-gray-400">Total Base Amount</Text>
                <Text className="font-bold">
                  ${invoiceTotalAmounts.invoice_amount}
                </Text>
              </View>
              <View className="flex-row justify-between mb-4">
                <Text className="text-gray-400">
                  Total Tax (
                  {invoiceAllData.taxes.map((t) => t.tax_name).join(" + ")})
                </Text>
                <Text className="font-bold">
                  ${invoiceTotalAmounts.total_tax_amount}
                </Text>
              </View>
              <View className="flex-row justify-between border-t border-gray-50 pt-3">
                <Text className="font-bold text-lg">Grand Total</Text>
                <Text className="font-bold text-lg">
                  ${invoiceTotalAmounts.total_invoice_value}
                </Text>
              </View>
            </View>

            {/* TDS Deduction Section (Form Inputs) */}
            <View className="bg-gray-50/50 border border-Gray-neutralGray rounded-xl p-4 mb-4">
              <View className="flex-row justify-between items-center mb-4">
                <Text className="font-bold">TDS Deduction</Text>
                {/** Interactive Checkbox */}
                <Pressable
                  onPress={() => setIsTdsApplicable(!isTdsApplicable)}
                  className="flex-row items-center gap-2"
                >
                  <MaterialIcons
                    name={
                      isTdsApplicable ? "check-box" : "check-box-outline-blank"
                    }
                    size={22}
                    color={
                      isTdsApplicable
                        ? colors.primary
                        : colors.Gray.ashShadeGray
                    }
                  />
                  <Text
                    className={`${getRegularPlatForm} text-xs text-Gray-ashShadeGray`}
                  >
                    TDS Applicable
                  </Text>
                </Pressable>
              </View>

              <View className="flex-row justify-between mb-4">
                <View className="w-[48%]">
                  <Text className="text-xs text-gray-400 mb-1.">
                    TDS Percentage
                  </Text>
                  {/* <TextInput
                    placeholder="10%"
                    className="bg-white border border-gray-200 rounded-lg p-3"
                  /> */}

                  {/* <View className={`flex-1 w-[25%].`}> */}
                  <Dropdown
                    mode="default"
                    data={tdsData}
                    labelField={"label"}
                    valueField={"value"}
                    onChange={(item) => {
                      setValue(item.value);
                      setIsFocus(false);
                    }}
                    value={value}
                    itemTextStyle={{ color: colors.primary }}
                    maxHeight={tdsDeductHeight}
                    containerStyle={styles.tdsStyleContainer}
                    selectedTextStyle={styles.selectedTextChange}
                    style={styles.tdsStyle}
                  />
                  {/* </View> */}
                </View>
                <View className="w-[48%]">
                  <Text className="text-xs text-gray-400 mb-1">TDS</Text>
                  <TextInput
                    placeholder="2%"
                    className="bg-white border border-gray-200 rounded-lg p-3"
                  />
                </View>
              </View>

              <View className="flex-row justify-between mb-6">
                <View className="w-[48%]">
                  <Text className="text-xs text-gray-400 mb-1">
                    Transaction Date
                  </Text>
                  <View className="bg-white border border-gray-200 rounded-lg p-3 flex-row justify-between">
                    <Text className="text-gray-300">12-02-2026</Text>
                    <MaterialIcons
                      name="calendar-today"
                      size={16}
                      color={colors.primary}
                    />
                  </View>
                </View>
                <View className="w-[48%]">
                  <Text className="text-xs text-gray-400 mb-1">
                    Transaction ID
                  </Text>
                  <TextInput
                    placeholder="123456789"
                    className="bg-white border border-gray-200 rounded-lg p-3"
                  />
                </View>
              </View>

              <View className="flex-row justify-between items-center">
                <Text className="text-Primary font-bold">
                  Net Payable Amount
                </Text>
                <Text className="text-Primary font-bold text-xl">
                  $12345678
                </Text>
              </View>
            </View>

            <View className={`flex-row items-center justify-between`}>
              <CustomButton
                title="Raise Query"
                containerClassName="w-[49%] bg-white border border-Primary mb-4"
                textClassName="text-Primary"
              />
              <CustomButton
                title="Mark Payment"
                containerClassName="w-[49%] mb-4"
                textClassName="text-white"
              />
            </View>
          </View>
        </ScrollView>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  tdsStyleContainer: {
    width: "20%",
    marginTop: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.primary,
    overflow: "hidden",
    elevation: 12,
  },

  selectedTextChange: {
    color: colors.primary,
    fontWeight: "700",
    fontSize: 18,
  },

  tdsStyle: {
    height: 43,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#D3D3D3",
    paddingHorizontal: 14,
    backgroundColor: colors.white,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
});

export default InvoicePopup;
