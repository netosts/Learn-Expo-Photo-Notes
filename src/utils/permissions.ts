import { Camera } from "expo-camera";
import * as MediaLibrary from "expo-media-library";
import { Alert, Linking } from "react-native";

/**
 * Request camera permissions with user-friendly error handling
 */
export const requestCameraPermission = async (): Promise<boolean> => {
  try {
    const { status } = await Camera.requestCameraPermissionsAsync();

    if (status !== "granted") {
      Alert.alert(
        "Camera Permission Required",
        "This app needs camera access to take photos. Please enable it in your settings.",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Open Settings", onPress: () => Linking.openSettings() },
        ]
      );
      return false;
    }

    return true;
  } catch (error) {
    console.error("Error requesting camera permission:", error);
    return false;
  }
};

/**
 * Request media library permissions with user-friendly error handling
 */
export const requestMediaLibraryPermission = async (): Promise<boolean> => {
  try {
    const { status } = await MediaLibrary.requestPermissionsAsync();

    if (status !== "granted") {
      Alert.alert(
        "Media Library Permission Required",
        "This app needs access to your media library to save photos. Please enable it in your settings.",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Open Settings", onPress: () => Linking.openSettings() },
        ]
      );
      return false;
    }

    return true;
  } catch (error) {
    console.error("Error requesting media library permission:", error);
    return false;
  }
};

/**
 * Check if camera permission is granted
 */
export const checkCameraPermission = async (): Promise<boolean> => {
  const { status } = await Camera.getCameraPermissionsAsync();
  return status === "granted";
};

/**
 * Check if media library permission is granted
 */
export const checkMediaLibraryPermission = async (): Promise<boolean> => {
  const { status } = await MediaLibrary.getPermissionsAsync();
  return status === "granted";
};
