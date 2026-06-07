import React, {useMemo} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {WebView} from 'react-native-webview';

interface VehicleMapProps {
  latitude: number | null;
  longitude: number | null;
  label: string;
}

const buildLeafletHtml = (
  latitude: number,
  longitude: number,
  label: string,
) => `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0" />
    <link
      rel="stylesheet"
      href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
      integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
      crossorigin=""
    />
    <style>
      html, body, #map { height: 100%; margin: 0; padding: 0; }
      .vehicle-label {
        font-size: 12px;
        font-weight: 600;
      }
    </style>
  </head>
  <body>
    <div id="map"></div>
    <script
      src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
      integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="
      crossorigin=""
    ></script>
    <script>
      const map = L.map('map').setView([${latitude}, ${longitude}], 15);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(map);
      L.marker([${latitude}, ${longitude}])
        .addTo(map)
        .bindPopup('<div class="vehicle-label">${label.replace(/'/g, "\\'")}</div>')
        .openPopup();
    </script>
  </body>
</html>`;

export const VehicleMap = ({latitude, longitude, label}: VehicleMapProps) => {
  const hasCoordinates =
    latitude !== null &&
    longitude !== null &&
    !(latitude === 0 && longitude === 0);

  const html = useMemo(() => {
    if (!hasCoordinates) {
      return '';
    }

    return buildLeafletHtml(latitude as number, longitude as number, label);
  }, [hasCoordinates, latitude, longitude, label]);

  if (!hasCoordinates) {
    return (
      <View style={styles.fallback}>
        <Text style={styles.fallbackText}>
          Posisi kendaraan tidak tersedia untuk ditampilkan di peta.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <WebView
        originWhitelist={['*']}
        source={{html}}
        style={styles.webview}
        scrollEnabled={false}
        javaScriptEnabled
        domStorageEnabled
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 240,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#EAECF0',
  },
  webview: {
    flex: 1,
    backgroundColor: '#F2F4F7',
  },
  fallback: {
    height: 120,
    borderRadius: 12,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#EAECF0',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  fallbackText: {
    color: '#667085',
    textAlign: 'center',
    fontSize: 13,
  },
});
