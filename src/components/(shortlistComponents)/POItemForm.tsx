import { View, Text, Pressable, Platform } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { Feather, MaterialIcons } from "@expo/vector-icons";
import { colors } from "@/src/constants/colors";
import { getRegularPlatForm } from "@/src/utils/platform";
import {
  ResourceRaisePurchaseDataProps,
  DepartMentProps,
  ProjectProps,
} from "@/src/interface/search.interface";
import { format } from "date-fns";
import formatError from "@/src/utils/formatError";
import { API_ROUTES } from "@/src/config/api-routes";
import api from "@/src/api/axios";
import { Picker } from "@react-native-picker/picker";
import DateTimePicker from "@react-native-community/datetimepicker";

interface Props {
  resource: ResourceRaisePurchaseDataProps;
  departments: DepartMentProps[];
  projects: ProjectProps[];
  setSelectedForPOData: React.Dispatch<
    React.SetStateAction<ResourceRaisePurchaseDataProps[]>
  >;
}

type PickerHandle = {
  focus: () => void;
  blur: () => void;
};
// interface DepartMentProps {
//   department_name: string;
//   id: number;
// }
// interface ProjectProps {
//   project_name: string;
//   id: number;
// }

const POItemForm = ({
  resource,
  departments,
  projects,
  setSelectedForPOData,
}: Props) => {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [pickingField, setPickingField] = useState<"start" | "end">("start");
  const [tempDate, setTempDate] = useState<Date>(
    resource.startDate ?? new Date(),
  );

  const openPicker = (field: "start" | "end") => {
    setPickingField(field);

    const initial =
      field === "start"
        ? (resource.startDate ?? new Date())
        : (resource.endDate ?? resource.startDate ?? new Date());

    setTempDate(initial);
    setShowDatePicker(true);
  };

  const applyDate = (selected: Date) => {
    setSelectedForPOData((prev) =>
      prev.map((item) => {
        if (item.resource_id !== resource.resource_id) return item;

        if (pickingField === "start") {
          const newStart = selected;
          const oldEnd = item.endDate;
          const fixedEnd = oldEnd && oldEnd < newStart ? newStart : oldEnd;
          return { ...item, startDate: newStart, endDate: fixedEnd };
        }

        const newEnd = selected;
        const oldStart = item.startDate;
        const fixedStart = oldStart && oldStart > newEnd ? newEnd : oldStart;
        return { ...item, endDate: newEnd, startDate: fixedStart };
      }),
    );
  };

  const onChangeDate = (_event: any, selected?: Date) => {
    if (!selected) {
      setShowDatePicker(false);
      return;
    }

    if (Platform.OS === "android") {
      setShowDatePicker(false);
      applyDate(selected);
      return;
    }

    setTempDate(selected);
  };
  return (
    <View className="bg-white border border-Gray-neutralGray rounded-xl p-4 mb-4">
      {/* Header Info */}
      <View className="flex-row justify-between items-center mb-4">
        <View className="flex-row items-center">
          <MaterialIcons name="check-box" size={24} color={colors.primary} />
          <Text className="ml-2 font-bold">
            R#00000{resource.resource_details?.id}
          </Text>
        </View>
        <Text className="text-Primary font-bold">
          ${resource.resource_details?.client_rate}
        </Text>
      </View>

      <View className="ml-8 mb-4">
        <Text
          className={`text-black-chineseBlack ${getRegularPlatForm} text-lg`}
        >
          {resource.resource_details?.skills
            ?.map((txt: any) => txt.name)
            .join(", ")}
        </Text>
        <Text className={`text-Gray-dustGray ${getRegularPlatForm} text-sm`}>
          {resource.resource_details?.primary_skills
            ?.map((txt: any) => txt.name)
            .join(", ")}
        </Text>
      </View>

      {/* Date Pickers Section */}
      <View className="flex-row justify-between mb-4">
        <View className="w-[48%]">
          <Text className="text-xs text-Gray-dustGray mb-1">PO Start Date</Text>
          <Pressable
            className="flex-row border border-Gray-neutralGray p-2 rounded-md items-center"
            onPress={() => {
              openPicker("start");
              console.log("Start Date Calender opens");
            }}
          >
            <Feather name="calendar" size={16} color={colors.primary} />
            <Text className="ml-2">
              {format(resource.startDate ?? new Date(), "dd-MM-yyyy")}
            </Text>
          </Pressable>
        </View>
        <View className="w-[48%]">
          <Text className="text-xs text-Gray-dustGray mb-1">PO End Date</Text>
          <Pressable
            className="flex-row border border-Gray-neutralGray p-2 rounded-md items-center"
            onPress={() => openPicker("end")}
          >
            <Feather name="calendar" size={16} color={colors.primary} />
            <Text className="ml-2">
              {format(
                resource.endDate ?? resource.startDate ?? new Date(),
                "dd-MM-yyyy",
              )}
            </Text>
          </Pressable>
        </View>
      </View>

      {/* Dropdowns Section */}
      <View className="flex-row justify-between">
        <View className="w-[48%]">
          <Text className="text-xs text-Gray-dustGray mb-1">Department</Text>
          <View className=" border border-Gray-neutralGray p-2 rounded-md  h-12 justify-center">
            <Picker
              style={{ height: 48, width: "100%" }}
              selectedValue={resource.department ?? 0}
              onValueChange={(d) =>
                setSelectedForPOData((prev) =>
                  prev.map((dr) =>
                    dr.resource_id === resource.resource_id
                      ? { ...dr, department: d }
                      : dr,
                  ),
                )
              }
              mode="dropdown"
              className="text-xs"
            >
              <Picker.Item
                label="Select"
                value={0}
                style={{
                  fontSize: 12,
                }}
              />
              {departments?.map((dept) => {
                return (
                  <Picker.Item
                    value={dept.id}
                    label={dept.department_name}
                    style={{
                      fontSize: 12,
                    }}
                  />
                );
              })}
            </Picker>
          </View>
        </View>
        <View className="w-[48%]">
          <Text className="text-xs text-Gray-dustGray mb-1">Project</Text>
          <View className="border border-Gray-neutralGray p-2 rounded-md h-12 justify-center">
            <Picker
              style={{ height: 48, width: "100%" }}
              selectedValue={resource.project ?? 0}
              onValueChange={(p) =>
                setSelectedForPOData((prev) =>
                  prev.map((pr) =>
                    pr.resource_id === resource.resource_id
                      ? { ...pr, project: p }
                      : pr,
                  ),
                )
              }
              mode="dropdown"
            >
              <Picker.Item
                label="Select"
                value={0}
                style={{
                  fontSize: 12,
                }}
              />

              {projects?.map((proj) => {
                return (
                  <Picker.Item
                    value={proj.id}
                    label={proj.project_name}
                    style={{
                      fontSize: 12,
                    }}
                  />
                );
              })}
            </Picker>
          </View>
        </View>
      </View>

      {/** Date Picker Data: */}
      {showDatePicker && Platform.OS === "android" && (
        <DateTimePicker
          value={tempDate}
          mode="date"
          display="default"
          onChange={onChangeDate}
          //When picking End date, don't allow before startDate
          minimumDate={
            pickingField === "end"
              ? (resource.startDate ?? undefined)
              : undefined
          }
        />
      )}

      {showDatePicker && Platform.OS === "ios" && (
        <View className={`mt-2 border border-Gray-neutralGray rounded-md p-2`}>
          <DateTimePicker
            value={tempDate}
            mode="date"
            display="spinner"
            onChange={onChangeDate}
            minimumDate={
              pickingField === "end"
                ? (resource.startDate ?? undefined)
                : undefined
            }
          />

          <View className={`flex-row justify-end gap-4 mt-2`}>
            <Pressable className={``} onPress={() => setShowDatePicker(false)}>
              <Text className={`text-Gray-dustGray`}>Cancel</Text>
            </Pressable>

            <Pressable
              onPress={() => {
                setShowDatePicker(false);
                applyDate(tempDate);
              }}
            >
              <Text className={`text-Primary font-bold`}>Done</Text>
            </Pressable>
          </View>
        </View>
      )}
    </View>
  );
};

export default POItemForm;
