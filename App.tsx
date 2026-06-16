// App.tsx (최종 클린 버전)

import React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context'; // 최신 버전으로 import
import MapView, { Marker } from 'react-native-maps';

const INITIAL_REGION = {
  latitude: 35.1154,
  longitude: 129.0423,
  latitudeDelta: 0.01,
  longitudeDelta: 0.01,
};

const MARKER_POSITION = {
  latitude: 35.1154,
  longitude: 129.0423,
};

function App(): React.JSX.Element {
  return (
    // edges 속성을 추가하여 SafeAreaView를 더 안전하게 사용
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <MapView style={styles.map} initialRegion={INITIAL_REGION}>
        <Marker
          coordinate={MARKER_POSITION}
          title="테스트 마커"
          description="드디어 보인다!"
        />
      </MapView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
});

export default App;