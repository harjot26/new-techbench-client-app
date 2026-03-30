import React, { useEffect, useRef } from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Animated,
  View,
  Text,
  Dimensions,
} from "react-native";
import CustomSafeAreaView from "./customSafeAreaView";
import { getSemiBoldPlatForm } from "@/src/utils/platform";

type CustomModalProps = {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

const SCREEN_HEIGHT = Dimensions.get("window").height;

const CustomModalPopUp: React.FC<CustomModalProps> = ({
  visible,
  onClose,
  children,
}) => {
  // 0 - fully transparent , 1 - fully visible
  const opacity = useRef(new Animated.Value(0)).current;

  // 0.95 - Slightly smaller , 1 - normal size
  // const scale = useRef(new Animated.Value(0.95)).current;

  // Slide from bottom 40 to 0
  const slideAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      // Opening Animation:
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
        // Animated.spring(scale, {
        //   toValue: 1,
        //   friction: 7,
        //   useNativeDriver: true,
        // }),
        Animated.timing(slideAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      // Closing Animation:
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
        // Animated.timing(scale, {
        //   toValue: 0.95,
        //   duration: 200,
        //   useNativeDriver: true,
        // }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible, opacity, slideAnim]);

  // this will help us to animate the pop up from bottom.
  const translateY = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [SCREEN_HEIGHT, 0],
  });

  return (
    <CustomSafeAreaView>
      <Modal
        visible={visible}
        transparent
        animationType="none"
        onRequestClose={onClose}
        statusBarTranslucent
        // style={{ flex: 1, justifyContent: "flex-end" }}
      >
        {/** BackDrop + Centered card */}
        <Animated.View
          style={[styles.backDrop, { opacity }]}
          className={`flex-1 justify-end`}
        >
          {/** Click outside to close */}
          <Pressable onPress={onClose} className={`absolute inset-0`} />

          {/** Card Container */}
          <Animated.View
            style={[{ transform: [{ translateY }] }]}
            className={`bg-white w-full rounded-t-2xl px-5 pt-4 pb-6 h-[95%]`}
          >
            {children}
          </Animated.View>
        </Animated.View>
      </Modal>
    </CustomSafeAreaView>
  );
};

const styles = StyleSheet.create({
  backDrop: {
    backgroundColor: "rgba(0,0,0,0.4)",
  },
});

export default CustomModalPopUp;
