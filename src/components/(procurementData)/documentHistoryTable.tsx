import { View, Text, Alert } from "react-native";
import React, { useState } from "react";
import { PoDocs, SowDocs } from "@/src/interface/search.interface";
import { Feather, Ionicons } from "@expo/vector-icons";
import { colors } from "@/src/constants/colors";
import {
  getBoldPlatForm,
  getRegularPlatForm,
  getSemiBoldPlatForm,
} from "@/src/utils/platform";
import CustomButton from "../globalComponents/customButton";
import { DownloadFile } from "@/src/utils/locallyDownloadFile";
import { format } from "date-fns";
import { TextInput } from "react-native-gesture-handler";

interface Props {
  sow_docs: SowDocs[];
  po_docs: PoDocs[];
}

const decodeName = (uri: string) => {
  const raw = uri.split("?")[0].split("/").pop() || "file";
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
};

const DocumentHistoryTable = ({ sow_docs, po_docs }: Props) => {
  const [downloadKey, setDownloadKey] = useState<string | null>(null);
  const [isActiveData, setIsActiveData] = useState<number | null>(null);

  const docsStructure: {
    date: string;
    sow_fileName?: string | undefined;
    po_fileName?: string | undefined;
    sow_url?: string;
    po_url?: string;
  }[] = [];

  for (let i = 0; i < po_docs.length; i++) {
    const po = po_docs[i];
    const so = sow_docs[i];

    if (!(po?.current_status && so?.current_status)) continue;

    const obj = {
      date: so.created,
      //   sow_fileName: so.sow_url.split("/").at(-1) || "N/A",
      //   po_fileName: po.po_url.split("/").at(-1) || "N/A",
      sow_fileName: so?.sow_url ? decodeName(so.sow_url) : undefined,
      po_fileName: po?.po_url ? decodeName(po.po_url) : undefined,
      sow_url: so.sow_url,
      po_url: po.po_url,
    };

    docsStructure.push(obj);
  }

  console.log("DocStructure: ", docsStructure);

  const handleDownload = async (url?: string, name?: string) => {
    if (!url) return;

    try {
      setDownloadKey(url);
      await DownloadFile(url);
      Alert.alert(
        "Downloaded",
        name ? `${name} ready to save/share.` : "File ready to save/share.",
      );
    } catch (error: any) {
      Alert.alert("Download failed", error?.message || "Something went wrong");
    } finally {
      setDownloadKey(null);
    }
  };

  return (
    <View className={``}>
      {sow_docs.length > 0 && po_docs.length > 0 && (
        <>
          <View
            className={`flex-row justify-between items-center border-b-2 border-Gray-neutralGray p-4`}
          >
            <View className={`flex-row items-center gap-2`}>
              <Ionicons
                name="document-outline"
                size={14}
                color={colors.primary}
              />
              <Text
                className={`${getBoldPlatForm("bold")} text-black-chineseBlack text-base`}
              >
                Documents History
              </Text>
            </View>
            <Text className={`${getRegularPlatForm} text-Primary text-base`}>
              {sow_docs?.filter((d) => d.current_status).length}
            </Text>
          </View>

          {/* <View className={`border-b-2 border-Primary`} /> */}
        </>
      )}

      {docsStructure.map((docs, index) => {
        const isLast = index === docsStructure.length - 1;
        return (
          <View
            key={index}
            className={`border-b-2. ${!isLast ? "border-b-2 border-Gray-darkGray" : ""} mb-2`}
          >
            {/* <View>
              <View className={`flex-row justify-between items-center`}>
                <View
                  className={`w-8 h-8 rounded-lg items-center justify-center bg-Primary`}
                >
                  <Text
                    className={`text-white text-sm ${getSemiBoldPlatForm("semibold")}`}
                  >
                    {index + 1}
                  </Text>
                </View>
                <View>
                  <Text
                    className={`text-sm text-black-chineseBlack ${getSemiBoldPlatForm("semibold")}`}
                  >
                    {docs.date ? format(docs.date, "dd-MM-yyyy") : "N/A"}
                  </Text>
                  <Text
                    className={`text-sm text-Gray-dustGray ${getRegularPlatForm}`}
                  >
                    {docs.sow_fileName?.length && docs.po_fileName?.length}
                    documents attached
                  </Text>
                </View>
                <View
                  className={`flex-row gap-2 items-center bg-green-veryLightGreen rounded-lg px-2 h-8`}
                >
                  <Feather name="check" color={colors.green.green} />
                  <Text
                    className={`text-sm text-green-green ${getSemiBoldPlatForm("semibold")}`}
                  >
                    {docs.sow_fileName === }
                  </Text>
                </View>

                <View
                  className={`w-8 h-8 rounded-md items-center justify-center bg-blue-paleBlue`}
                >
                  <Ionicons name="chevron-down" />
                  <Ionicons name="chevron-up" />
                </View>
              </View>
              <View>
                <Text
                  className={`text-Gray-dustGray ${getRegularPlatForm} text-sm`}
                >
                  PO
                </Text>
                <View
                  className={`flex-row items-center justify-between w-[100%] gap-2 mt-2`}
                >
                  <Text className={`w-fit max-w-[62%] bg-pink-300`}>
                    {docs.po_fileName}
                  </Text>

                  <CustomButton
                    title={
                      downloadKey === docs.po_url
                        ? "Downloading..."
                        : "Download"
                    }
                    containerClassName={`w-[35%] bg-white border border-Primary rounded-md h-10`}
                    textClassName="text-Primary"
                    onPress={() =>
                      handleDownload(docs.po_url, docs.po_fileName)
                    }
                    disabled={downloadKey !== null}
                  />
                  {/* <Text>{docs.po_url}</Text> */}
            {/* </View>
              </View>
            </View> */}

            <View
              className={`flex-row justify-between items-center border-b-2 border-Gray-brightDarkGray mb-2 p-4`}
            >
              <View className={` mb-2.`}>
                <Text
                  className={`text-black-chineseBlack text-lg w-fit max-w-[85%] ${getRegularPlatForm}`}
                >
                  {docs.sow_fileName}
                </Text>
                <Text
                  className={`text-Gray-dustGray text-sm ${getRegularPlatForm}`}
                >
                  SOW
                </Text>
                <Text
                  className={`text-black-chineseBlack text-lg w-fit max-w-[85%] ${getRegularPlatForm}`}
                >
                  {docs.po_fileName}
                </Text>
                <Text
                  className={`text-Gray-dustGray text-sm ${getRegularPlatForm}`}
                >
                  PO
                </Text>
              </View>
              {isActiveData === index ? (
                <>
                  <Ionicons
                    name="chevron-up"
                    onPress={() => setIsActiveData(null)}
                    color={colors.primary}
                  />
                </>
              ) : (
                <View>
                  <Ionicons
                    name="chevron-down"
                    onPress={() => setIsActiveData(index)}
                    color={colors.primary}
                  />
                </View>
              )}
              <View></View>
            </View>

            {isActiveData === index && (
              <View className={`mb-2 px-4`}>
                <Text
                  className={`text-Gray-dustGray ${getRegularPlatForm} text-sm`}
                >
                  Date
                </Text>
                <Text
                  className={`text-black-chineseBlack ${getRegularPlatForm} text-sm`}
                >
                  {docs.date ? format(docs.date, "dd-MM-yyyy") : "N/A"}
                </Text>

                <View>
                  <Text
                    className={`text-Gray-dustGray ${getRegularPlatForm} text-sm`}
                  >
                    SOW
                  </Text>

                  <View
                    className={`flex-row items-center justify-between w-[100%] gap-2`}
                  >
                    <Text className={`w-fit max-w-[62%] bg-pink-300.`}>
                      {docs.sow_fileName}
                    </Text>

                    <CustomButton
                      title={
                        downloadKey === docs.sow_url
                          ? "Downloading..."
                          : "Download"
                      }
                      containerClassName={`w-[35%] bg-white border border-purple-vibrantPurple rounded-md h-10`}
                      textClassName="text-purple-vibrantPurple"
                      onPress={() =>
                        handleDownload(docs.sow_url, docs.sow_fileName)
                      }
                      disabled={downloadKey !== null}
                    />
                  </View>
                </View>

                <View>
                  <Text
                    className={`text-Gray-dustGray ${getRegularPlatForm} text-sm`}
                  >
                    PO
                  </Text>

                  <View
                    className={`flex-row items-center justify-between w-[100%] gap-2`}
                  >
                    <Text className={`w-fit max-w-[62%] bg-pink-300.`}>
                      {docs.po_fileName}
                    </Text>

                    <CustomButton
                      title={
                        downloadKey === docs.po_url
                          ? "Downloading..."
                          : "Download"
                      }
                      containerClassName={`w-[35%] bg-white border border-purple-vibrantPurple rounded-md h-10`}
                      textClassName="text-purple-vibrantPurple"
                      onPress={() =>
                        handleDownload(docs.po_url, docs.po_fileName)
                      }
                      disabled={downloadKey !== null}
                    />
                  </View>
                </View>
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
};

export default DocumentHistoryTable;
