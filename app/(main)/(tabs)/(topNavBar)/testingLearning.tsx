import { View, Text, FlatList } from "react-native";
import React from "react";
import MainLayout from "@/src/components/mainContentComponents/mainLayout";

interface InvoiceDataType {
  id: number;
  invoice_name: string;
  invoice_amount: number;
}

const TestingLearning = () => {
  const data = [
    { id: 1, name: "Harry" },
    { id: 2, name: "Garry" },
    { id: 3, name: "Larry" },
  ];

  const invoiceData = [
    { id: 1, invoice_name: "scdfss", invoice_amount: 16 },
    { id: 2, invoice_name: "jhvbsjc", invoice_amount: 76 },
    { id: 3, invoice_name: "uiweuie", invoice_amount: 136 },
    { id: 4, invoice_name: "bxzczxb", invoice_amount: 1690 },
  ];

  //   const renderFlatListItem = ({
  //     item,
  //   }: {
  //     item: { id: number; name: string };
  //   }) => {
  //     return (
  //       <View>
  //         <Text>{item.name}</Text>
  //       </View>
  //     );
  //   };

  const invoiceRenderItem = ({ item }: { item: InvoiceDataType }) => {
    return (
      <View key={item.id} className={`flex-row items-center justify-between`}>
        <Text>{item.invoice_name}</Text>
        <Text>{item.invoice_amount}</Text>
      </View>
    );
  };
  return (
    <MainLayout>
      <Text>TestingLearning</Text>

      <FlatList
        data={invoiceData}
        keyExtractor={(item) => item.id.toString()}
        // renderItem={({ item }) => (
        //   <View>
        //     <Text>{item.name}</Text>
        //   </View>
        // )}
        renderItem={invoiceRenderItem}
        ListEmptyComponent={() => <Text>No Data Found</Text>}
      />
    </MainLayout>
  );
};

export default TestingLearning;
