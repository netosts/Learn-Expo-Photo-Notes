import { Ionicons } from "@expo/vector-icons";
import { CameraType, CameraView, useCameraPermissions } from "expo-camera";
import * as MediaLibrary from "expo-media-library";
import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Button } from "../components/Button";
import { usePhotoNotes } from "../hooks/usePhotoNotes";
import {
  requestCameraPermission,
  requestMediaLibraryPermission,
} from "../utils/permissions";

export default function CameraScreen() {
  const [facing, setFacing] = useState<CameraType>("back");
  const [permission, requestPermission] = useCameraPermissions();
  const [mediaPermission, requestMediaPermission] =
    MediaLibrary.usePermissions();
  const [caption, setCaption] = useState("");
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const cameraRef = useRef<CameraView>(null);
  const { addPhotoNote } = usePhotoNotes();

  // Request permissions on mount
  useEffect(() => {
    (async () => {
      if (!permission?.granted) {
        await requestCameraPermission();
      }
      if (!mediaPermission?.granted) {
        await requestMediaLibraryPermission();
      }
    })();
  }, []);

  const toggleCameraFacing = () => {
    setFacing((current) => (current === "back" ? "front" : "back"));
  };

  const takePicture = async () => {
    if (!cameraRef.current) {
      return;
    }

    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.8,
      });

      if (photo?.uri) {
        setCapturedPhoto(photo.uri);
      }
    } catch (error) {
      console.error("Error taking picture:", error);
      Alert.alert("Error", "Failed to take picture. Please try again.");
    }
  };

  const savePhoto = async () => {
    if (!capturedPhoto) {
      return;
    }

    setIsSaving(true);
    try {
      // Save to media library
      const asset = await MediaLibrary.createAssetAsync(capturedPhoto);

      // Save metadata to AsyncStorage
      await addPhotoNote(asset.uri, caption);

      Alert.alert("Success", "Photo saved successfully!", [
        {
          text: "OK",
          onPress: () => {
            setCapturedPhoto(null);
            setCaption("");
          },
        },
      ]);
    } catch (error) {
      console.error("Error saving photo:", error);
      Alert.alert("Error", "Failed to save photo. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const discardPhoto = () => {
    Alert.alert(
      "Discard Photo",
      "Are you sure you want to discard this photo?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Discard",
          style: "destructive",
          onPress: () => {
            setCapturedPhoto(null);
            setCaption("");
          },
        },
      ]
    );
  };

  // Handle permission states
  if (!permission) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>Loading camera...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>
          Camera permission is required to use this feature.
        </Text>
        <Button
          title="Grant Permission"
          onPress={requestPermission}
          style={styles.permissionButton}
        />
      </View>
    );
  }

  // Show captured photo preview
  if (capturedPhoto) {
    return (
      <View style={styles.container}>
        <View style={styles.previewContainer}>
          <img
            src={capturedPhoto}
            style={styles.preview as any}
            alt="Captured photo"
          />
        </View>

        <View style={styles.captionContainer}>
          <TextInput
            style={styles.input}
            placeholder="Add a caption (optional)"
            placeholderTextColor="#999"
            value={caption}
            onChangeText={setCaption}
            multiline
            maxLength={200}
          />
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title="Discard"
            onPress={discardPhoto}
            variant="secondary"
            style={styles.actionButton}
          />
          <Button
            title="Save"
            onPress={savePhoto}
            loading={isSaving}
            disabled={isSaving}
            style={styles.actionButton}
          />
        </View>
      </View>
    );
  }

  // Show camera preview
  return (
    <View style={styles.container}>
      <CameraView ref={cameraRef} style={styles.camera} facing={facing}>
        <View style={styles.cameraControls}>
          <TouchableOpacity
            style={styles.flipButton}
            onPress={toggleCameraFacing}
          >
            <Ionicons name="camera-reverse" size={32} color="#fff" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.captureButton} onPress={takePicture}>
            <View style={styles.captureButtonInner} />
          </TouchableOpacity>

          <View style={styles.placeholder} />
        </View>
      </CameraView>

      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>
          📸 Tap the button to capture a photo
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  camera: {
    flex: 1,
  },
  cameraControls: {
    position: "absolute",
    bottom: 40,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  flipButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 4,
    borderColor: "rgba(255, 255, 255, 0.5)",
  },
  captureButtonInner: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: "#fff",
  },
  placeholder: {
    width: 56,
  },
  previewContainer: {
    flex: 1,
    backgroundColor: "#000",
  },
  preview: {
    width: "100%",
    height: "100%",
    objectFit: "contain",
  },
  captionContainer: {
    backgroundColor: "#1C1C1E",
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: "#38383A",
  },
  input: {
    backgroundColor: "#2C2C2E",
    borderRadius: 12,
    padding: 16,
    color: "#fff",
    fontSize: 16,
    minHeight: 80,
    textAlignVertical: "top",
  },
  buttonContainer: {
    flexDirection: "row",
    padding: 16,
    gap: 12,
    backgroundColor: "#1C1C1E",
  },
  actionButton: {
    flex: 1,
  },
  permissionButton: {
    marginTop: 16,
    marginHorizontal: 20,
  },
  message: {
    textAlign: "center",
    paddingHorizontal: 20,
    color: "#fff",
    fontSize: 16,
  },
  infoContainer: {
    backgroundColor: "#1C1C1E",
    padding: 16,
    alignItems: "center",
  },
  infoText: {
    color: "#999",
    fontSize: 14,
  },
});
