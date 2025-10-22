import React from "react";
import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { PhotoNote } from "../utils/types";

interface PhotoCardProps {
  photoNote: PhotoNote;
  onPress: () => void;
  onLongPress: () => void;
}

const { width } = Dimensions.get("window");
const CARD_SIZE = (width - 48) / 2; // 2 columns with padding

export const PhotoCard: React.FC<PhotoCardProps> = ({
  photoNote,
  onPress,
  onLongPress,
}) => {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      onLongPress={onLongPress}
      activeOpacity={0.8}
    >
      <Image source={{ uri: photoNote.uri }} style={styles.image} />
      {photoNote.caption ? (
        <View style={styles.captionOverlay}>
          <Text style={styles.captionText} numberOfLines={2}>
            {photoNote.caption}
          </Text>
        </View>
      ) : null}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: CARD_SIZE,
    height: CARD_SIZE,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#f0f0f0",
    marginBottom: 16,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  captionOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    padding: 8,
  },
  captionText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "500",
  },
});
