import { View, Text, TextInput, Pressable, ScrollView } from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import CustomButton from "../globalComponents/customButton";
import MainLayout from "../mainContentComponents/mainLayout";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "@/src/constants/colors";
import {
  shortlistResource,
  ResourceRaisePurchaseDataProps,
  DepartMentProps,
  ProjectProps,
} from "@/src/interface/search.interface";
import POItemForm from "./POItemForm";
import { addDays, format } from "date-fns";
import api from "@/src/api/axios";
import { API_ROUTES } from "@/src/config/api-routes";
import formatError from "@/src/utils/formatError";

interface CartView {
  onBack: () => void;
  selectedResources: shortlistResource[];
  selectedId: number[];
  setSelectedId: React.Dispatch<React.SetStateAction<number[]>>;
  setShortlistedResources: React.Dispatch<
    React.SetStateAction<shortlistResource[]>
  >;
}

const PurchaseOrderCartView = ({
  onBack,
  selectedResources,
  selectedId,
  setSelectedId,
  setShortlistedResources,
}: CartView) => {
  console.log("Hi, I'm on Purchase Order Cart View!!!!");
  const [prjoectList, setProjectList] = useState<ProjectProps[]>([]);
  const [departments, setDepartMents] = useState<DepartMentProps[]>([]);
  const [selectedForPOData, setSelectedForPOData] = useState<
    ResourceRaisePurchaseDataProps[]
  >(
    selectedResources.map((res) => {
      return {
        ...res,
        department: null,
        project: null,
        startDate: addDays(new Date(), 2),
        endDate: addDays(new Date(), 92),
      };
    }),
  );
  const [procurementNotes, setProcurementNotes] = useState("");

  function earlistDate(dates: Date[]): Date | null {
    if (dates.length === 0) return null;

    return dates.reduce((min, d) => (d.getTime() < min.getTime() ? d : min));
  }

  function lastEndDate(dates: Date[]): Date | null {
    if (dates.length === 0) return null;

    return dates.reduce((max, d) => (d.getTime() > max.getTime() ? d : max));
  }

  const earliestStartDate = earlistDate(
    selectedForPOData.map((item) => item.startDate),
  );

  const maxEndDate = lastEndDate(selectedForPOData.map((end) => end.endDate));

  const calculateAverage = (resources: ResourceRaisePurchaseDataProps[]) => {
    const total = resources.reduce((acc, resource) => {
      return acc + (resource.resource_details?.client_rate || 0);
    }, 0);

    return total / resources.length;
  };

  const avgRate = calculateAverage(selectedForPOData);

  const handlePostMethod = async () => {
    const hired_resource = selectedForPOData.map((res) => ({
      resource_id: res.resource_id,
      po_dates: [
        {
          start_date: format(res.startDate, "yyyy-MM-dd"),
          end_date: format(res.endDate, "yyyy-MM-dd"),
        },
      ],
      department_name: res.department || null,
      project_name: res.project || null,
    }));

    if (!earliestStartDate || !maxEndDate) return;

    const purchaseSendingData = {
      start_date: format(earliestStartDate, "yyyy-MM-dd"),
      end_date: format(maxEndDate, "yyyy-MM-dd"),
      hired_resource: hired_resource,
      reference_id: null,
      note_for_procurement: procurementNotes,
    };

    console.log("Sending Raise Purchase order Data!! ", purchaseSendingData);

    try {
      const res = await api.post(
        API_ROUTES.purchaseOrders.create,
        purchaseSendingData,
      );

      console.log("Response of raise purchase order post method: ", res);

      setShortlistedResources((prev) =>
        prev.filter(
          (r) =>
            !!hired_resource.find((res) => res.resource_id !== r.resource_id),
        ),
      );
      setSelectedId([]);
      onBack();
    } catch (error) {
      formatError(error);
      console.log("Raise Purchase Order Post Method!! ", format);
    }
  };

  useEffect(() => {
    const getDepartmentAndProjectData = async () => {
      try {
        const [deptRes, projRes] = await Promise.all([
          api.get(API_ROUTES.company_departments.all),
          api.get(API_ROUTES.company_projects.all),
        ]);

        const departments = deptRes.data; // array
        const projects = projRes.data; // array

        console.log("Department Data: ", departments);
        console.log("Projects Data: ", projects);

        setDepartMents(departments);
        setProjectList(projects);
      } catch (error) {
        formatError(error);
        console.log("Error: ", error);
      }
    };

    getDepartmentAndProjectData();
  }, []);
  return (
    <MainLayout>
      {/* Back navigation to list */}
      <Pressable onPress={onBack} className="mb-2">
        <MaterialIcons name="arrow-back" size={16} color={colors.primary} />
        {/* <Text className="ml-2 font-bold text-lg">Purchase Order</Text> */}
      </Pressable>

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {selectedForPOData.map((item) => (
          <POItemForm
            key={item.id}
            resource={item}
            departments={departments}
            projects={prjoectList}
            setSelectedForPOData={setSelectedForPOData}
          />
        ))}

        {/* PO Summary Section */}
        <View className="mt-6 p-4 bg-white rounded-lg border border-Gray-neutralGray">
          <Text className="font-bold mb-4">Purchase Order Summary</Text>
          <View className={`flex-row gap-6 items-center mb-2 justify-between`}>
            <Text className={``}>Purchase Order Start: </Text>
            <Text className={`text-Primary`}>
              {earliestStartDate
                ? format(earliestStartDate, "dd-MM-yyyy")
                : "N/A"}
            </Text>
          </View>
          <View className={`flex-row gap-8 items-center mb-2 justify-between`}>
            <Text className={``}>Purchase Order End: </Text>
            <Text className={`text-Primary`}>
              {maxEndDate ? format(maxEndDate, "dd-MM-yyyy") : "N/A"}
            </Text>
          </View>

          {/* <View className={`flex-row justify-between items-center mb-2`}>
              <Text className={``}>Resource ID</Text>
              <Text className={`text-Primary`}>R#000016</Text>
            </View> */}

          <View className={`flex-row justify-between items-center mb-2`}>
            <Text className={``}>Avg Rate/Hour: </Text>
            <Text className={`text-Primary`}>
              {avgRate ? `$${avgRate.toFixed(2)}` : "N/A"}
            </Text>
          </View>

          <View className="flex-row justify-between mb-2">
            <Text>Total Resources: </Text>
            <Text className="text-Primary font-bold">{selectedId.length}</Text>
          </View>

          <TextInput
            placeholder="Notes about the Resources"
            multiline
            className="border border-Gray-neutralGray p-2 rounded-md h-20 text-start mb-2"
            value={procurementNotes}
            onChangeText={(proText: any) => setProcurementNotes(proText)}
          />
        </View>

        <CustomButton
          title="Raise Purchase Order"
          containerClassName="bg-Primary my-6"
          onPress={handlePostMethod}
        />
      </ScrollView>
    </MainLayout>
  );
};

export default PurchaseOrderCartView;
