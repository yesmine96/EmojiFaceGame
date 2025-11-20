import { Camera, useCameraDevice } from 'react-native-vision-camera';
import { StyleSheet, Text } from 'react-native';

export default function FaceRecognitionCamera() {
  const device = useCameraDevice('front');
  if (device == null) {
    return <Text>Loading camera...</Text>;
  }

  return <Camera style={StyleSheet.absoluteFill} device={device} isActive={true} />;
}
