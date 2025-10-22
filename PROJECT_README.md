# 📸 Photo Notes - Learn React Native with Expo

A React Native learning project that demonstrates how to build a photo notes app using Expo's device APIs. Take photos with your camera, add captions, and manage them in a gallery.

## 🎯 Project Objectives

This project is designed to help you learn:

- **Device Permissions**: Request and handle camera and media library permissions
- **Expo Camera**: Capture photos using the device camera
- **Media Library**: Save photos to the device
- **AsyncStorage**: Store metadata locally
- **Navigation**: Tab-based navigation with Expo Router
- **File Sharing**: Share photos with other apps

## ✨ Features

### Camera Screen

- ✅ Live camera preview
- ✅ Front/back camera toggle
- ✅ Photo capture with preview
- ✅ Caption input (up to 200 characters)
- ✅ Save to media library
- ✅ Permission handling with user-friendly messages

### Gallery Screen

- ✅ Grid view of all saved photos
- ✅ Caption overlays on photos
- ✅ Tap to view full-size photo with details
- ✅ Long-press for options (share/delete)
- ✅ Pull-to-refresh
- ✅ Empty state with helpful message

## 🛠️ Tech Stack

- **Expo SDK 54** - React Native framework
- **Expo Router** - File-based navigation
- **expo-camera** - Camera API
- **expo-media-library** - Media storage
- **expo-sharing** - Share functionality
- **@react-native-async-storage/async-storage** - Local data storage
- **TypeScript** - Type safety

## 📁 Project Structure

```
src/
├── app/
│   ├── _layout.tsx           # Root layout
│   └── (tabs)/
│       ├── _layout.tsx       # Tab navigation
│       ├── index.tsx         # Camera tab
│       └── gallery.tsx       # Gallery tab
├── components/
│   ├── Button.tsx            # Reusable button component
│   └── PhotoCard.tsx         # Photo grid item
├── screens/
│   ├── Camera.tsx            # Camera screen logic
│   └── Gallery.tsx           # Gallery screen logic
├── hooks/
│   └── usePhotoNotes.ts      # Custom hook for photo management
└── utils/
    ├── types.ts              # TypeScript interfaces
    ├── storage.ts            # AsyncStorage utilities
    └── permissions.ts        # Permission handling
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo Go app (for testing on physical device)
- Android Studio / Xcode (for emulator testing)

### Installation

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npx expo start
   ```

3. **Run on your device**

   - **iOS**: Scan the QR code with Camera app
   - **Android**: Scan the QR code with Expo Go app
   - **Emulator**: Press `a` for Android or `i` for iOS

## 🔑 Key Learning Concepts

### 1. Permission Management

Learn how to request and handle device permissions gracefully:

```typescript
// Request camera permission
const { status } = await Camera.requestCameraPermissionsAsync();

// Handle denial with helpful messages
if (status !== "granted") {
  Alert.alert(
    "Camera Permission Required",
    "Please enable camera access in settings.",
    [
      { text: "Cancel" },
      { text: "Open Settings", onPress: () => Linking.openSettings() },
    ]
  );
}
```

### 2. Camera Integration

Understand how to use Expo Camera:

```typescript
<CameraView ref={cameraRef} facing="back">
  {/* Camera controls */}
</CameraView>;

// Take picture
const photo = await cameraRef.current.takePictureAsync();
```

### 3. Local Data Storage

Store and retrieve photo metadata:

```typescript
// Save photo note
await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(photoNotes));

// Retrieve photo notes
const data = await AsyncStorage.getItem(STORAGE_KEY);
const notes = JSON.parse(data);
```

### 4. Custom Hooks

Create reusable logic with custom hooks:

```typescript
const { photoNotes, addPhotoNote, removePhotoNote } = usePhotoNotes();
```

### 5. File-based Routing

Use Expo Router for navigation:

```
src/app/
  (tabs)/          # Tab group
    index.tsx      # Camera (default tab)
    gallery.tsx    # Gallery tab
```

## 📱 Testing on Device

### Android

1. Install Expo Go from Play Store
2. Scan QR code from terminal
3. Grant camera and storage permissions when prompted

### iOS

1. Install Expo Go from App Store
2. Scan QR code with Camera app
3. Grant camera and photo library permissions when prompted

## 🐛 Troubleshooting

### Camera not working

- Ensure you've granted camera permissions
- Try restarting the app after granting permissions
- Check if camera works in other apps

### Photos not saving

- Grant media library permissions
- Check device storage availability
- Verify AsyncStorage is working

### Build errors

```bash
# Clear cache and restart
npx expo start --clear
```

## 📚 Learning Resources

- [Expo Camera Documentation](https://docs.expo.dev/versions/latest/sdk/camera/)
- [Expo Media Library](https://docs.expo.dev/versions/latest/sdk/media-library/)
- [Expo Router Guide](https://docs.expo.dev/router/introduction/)
- [AsyncStorage Guide](https://react-native-async-storage.github.io/async-storage/)

## 🎓 What You'll Learn

By building this app, you'll understand:

- ✅ How to request and handle device permissions
- ✅ Working with Expo's camera API
- ✅ Saving and loading data locally
- ✅ Creating reusable React components
- ✅ Managing state with custom hooks
- ✅ File-based navigation with Expo Router
- ✅ TypeScript in React Native
- ✅ Handling image URIs and file paths
- ✅ Building a responsive grid layout
- ✅ Implementing share functionality

## 🚧 Future Enhancements

Ideas to extend this project:

- [ ] Edit photo captions
- [ ] Add photo filters
- [ ] Search/filter photos by caption
- [ ] Export all photos as ZIP
- [ ] Cloud backup integration
- [ ] Photo albums/categories
- [ ] Date-based sorting
- [ ] Photo editing (crop, rotate)

## 📄 License

This is a learning project - feel free to use and modify as you learn!

---

**Happy Learning! 🎉**
