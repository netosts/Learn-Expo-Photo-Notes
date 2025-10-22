import { Ionicons } from "@expo/vector-icons";
import * as Sharing from "expo-sharing";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  Modal,
  RefreshControl,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { PhotoCard } from "../components/PhotoCard";
import { usePhotoNotes } from "../hooks/usePhotoNotes";
import { PhotoNote } from "../utils/types";

export default function GalleryScreen() {
  const { photoNotes, isLoading, removePhotoNote, refreshPhotoNotes } =
    usePhotoNotes();
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoNote | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refreshPhotoNotes();
    setIsRefreshing(false);
  };

  const handlePhotoPress = (photo: PhotoNote) => {
    setSelectedPhoto(photo);
  };

  const handlePhotoLongPress = (photo: PhotoNote) => {
    Alert.alert("Photo Options", "What would you like to do with this photo?", [
      {
        text: "Share",
        onPress: () => handleShare(photo),
      },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => handleDelete(photo),
      },
      {
        text: "Cancel",
        style: "cancel",
      },
    ]);
  };

  const handleShare = async (photo: PhotoNote) => {
    try {
      const isAvailable = await Sharing.isAvailableAsync();

      if (!isAvailable) {
        Alert.alert("Error", "Sharing is not available on this device");
        return;
      }

      await Sharing.shareAsync(photo.uri, {
        dialogTitle: photo.caption || "Share Photo",
      });
    } catch (error) {
      console.error("Error sharing photo:", error);
      Alert.alert("Error", "Failed to share photo");
    }
  };

  const handleDelete = (photo: PhotoNote) => {
    Alert.alert(
      "Delete Photo",
      "Are you sure you want to delete this photo? This action cannot be undone.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await removePhotoNote(photo.id);
              Alert.alert("Success", "Photo deleted successfully");
            } catch (error) {
              Alert.alert("Error", "Failed to delete photo");
            }
          },
        },
      ]
    );
  };

  const closeModal = () => {
    setSelectedPhoto(null);
  };

  const renderPhotoCard = ({ item }: { item: PhotoNote }) => (
    <PhotoCard
      photoNote={item}
      onPress={() => handlePhotoPress(item)}
      onLongPress={() => handlePhotoLongPress(item)}
    />
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="images-outline" size={80} color="#666" />
      <Text style={styles.emptyTitle}>No Photos Yet</Text>
      <Text style={styles.emptySubtitle}>
        Take your first photo to get started!
      </Text>
    </View>
  );

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Loading photos...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Photo Notes</Text>
        <Text style={styles.headerSubtitle}>
          {photoNotes.length} {photoNotes.length === 1 ? "photo" : "photos"}
        </Text>
      </View>

      <FlatList
        data={photoNotes}
        renderItem={renderPhotoCard}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.gridContainer}
        columnWrapperStyle={styles.row}
        ListEmptyComponent={renderEmpty}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            tintColor="#007AFF"
          />
        }
      />

      {/* Photo Detail Modal */}
      <Modal
        visible={selectedPhoto !== null}
        transparent
        animationType="fade"
        onRequestClose={closeModal}
      >
        <View style={styles.modalContainer}>
          <TouchableOpacity
            style={styles.modalBackdrop}
            activeOpacity={1}
            onPress={closeModal}
          />

          {selectedPhoto && (
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <TouchableOpacity
                  onPress={closeModal}
                  style={styles.closeButton}
                >
                  <Ionicons name="close" size={28} color="#fff" />
                </TouchableOpacity>

                <View style={styles.modalActions}>
                  <TouchableOpacity
                    onPress={() => handleShare(selectedPhoto)}
                    style={styles.modalActionButton}
                  >
                    <Ionicons name="share-outline" size={24} color="#fff" />
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => {
                      closeModal();
                      handleDelete(selectedPhoto);
                    }}
                    style={styles.modalActionButton}
                  >
                    <Ionicons name="trash-outline" size={24} color="#FF3B30" />
                  </TouchableOpacity>
                </View>
              </View>

              <Image
                source={{ uri: selectedPhoto.uri }}
                style={styles.modalImage}
                resizeMode="contain"
              />

              {selectedPhoto.caption ? (
                <View style={styles.modalCaptionContainer}>
                  <Text style={styles.modalCaption}>
                    {selectedPhoto.caption}
                  </Text>
                  <Text style={styles.modalDate}>
                    {new Date(selectedPhoto.timestamp).toLocaleDateString(
                      "en-US",
                      {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      }
                    )}
                  </Text>
                </View>
              ) : null}
            </View>
          )}
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#000",
  },
  loadingText: {
    marginTop: 16,
    color: "#999",
    fontSize: 16,
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#333",
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#999",
  },
  gridContainer: {
    padding: 16,
    flexGrow: 1,
  },
  row: {
    justifyContent: "space-between",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 100,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: "#999",
    textAlign: "center",
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.95)",
  },
  modalBackdrop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  modalContent: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    paddingTop: 50,
  },
  closeButton: {
    padding: 8,
  },
  modalActions: {
    flexDirection: "row",
    gap: 16,
  },
  modalActionButton: {
    padding: 8,
  },
  modalImage: {
    flex: 1,
    width: "100%",
  },
  modalCaptionContainer: {
    padding: 20,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
  },
  modalCaption: {
    fontSize: 16,
    color: "#fff",
    marginBottom: 8,
    lineHeight: 24,
  },
  modalDate: {
    fontSize: 12,
    color: "#999",
  },
});
