import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import CameraView from '../components/CameraView';

export default function GameScreen() {
  const [faces, setFaces] = useState<any[]>([]);

  return (
    <View style={styles.container}>
      <CameraView />

      {/* Display number of faces detected */}
      <Text style={styles.info}>{`Faces detected: ${faces.length}`} test</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  info: { textAlign: 'center', margin: 10, fontSize: 16 },
});
