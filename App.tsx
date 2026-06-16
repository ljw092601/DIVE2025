// App.tsx (최종 진단을 위한 최소 기능 코드)

import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

// 부산역 근처를 초기 위치로 설정
const INITIAL_REGION = {
  latitude: 35.1154,
  longitude: 129.0423,
  latitudeDelta: 0.01, // 지도를 조금 더 확대해서 시작
  longitudeDelta: 0.01,
};

// 마커를 표시할 고정된 위치
const MARKER_POSITION = {
  latitude: 35.1154,
  longitude: 129.0423,
};

function App(): React.JSX.Element {
  return (
    <SafeAreaView style={styles.container}>
      <MapView style={styles.map} initialRegion={INITIAL_REGION}>
        {/* 다른 모든 로직을 배제하고, 고정된 마커 하나만 띄워봅니다. */}
        <Marker
          coordinate={MARKER_POSITION}
          title="테스트 마커"
          description="이 마커가 보이면 렌더링은 정상입니다."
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