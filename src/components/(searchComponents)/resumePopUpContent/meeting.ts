import { Linking, Alert } from "react-native";
const joinMeeting = async (meetingLink: string) => {
  const supported = await Linking.canOpenURL(meetingLink);

  if (!supported) {
    Alert.alert("can't open the meeting link");
    return;
  }
  await Linking.openURL(meetingLink);
};
