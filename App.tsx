import React from 'react';
import { SafeAreaView } from 'react-native';
import WebView from 'react-native-webview'; // ✅ default import

const HTML = `
<!doctype html>
<html>
  <head><meta charset="utf-8"/></head>
  <body><h1>Hello from Kakao WebView</h1></body>
</html>
`;

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <WebView source={{ html: HTML }} />
    </SafeAreaView>
  );
}
