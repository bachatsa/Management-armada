# Manajemen Armada

Aplikasi mobile React Native CLI untuk manajemen dan pelacakan armada kendaraan melalui [MBTA API v3](https://api-v3.mbta.com/docs/swagger/index.html).

## Fitur

- Daftar kendaraan dalam bentuk card (label, status, koordinat, waktu update)
- Pagination 10 data per fetch + pull-to-refresh
- Filter multi-select berdasarkan **Rute** dan **Trip**
- Halaman detail kendaraan lengkap
- Peta posisi kendaraan menggunakan **Leaflet** via WebView (bonus)
- Loading indicator dan pesan error yang mudah dipahami
- Mendukung **Android** (min SDK 24) dan **iOS** (min OS 15.1 — requirement React Native 0.79)

## Prasyarat

- Node.js >= 18
- npm atau yarn
- Xcode 15+ (untuk iOS)
- CocoaPods (`gem install cocoapods`)
- Android Studio + Android SDK (API 24+)
- JDK 17

## Instalasi

```bash
cd ~/Documents/freelance/mbta-vehicles
npm install
cd ios && pod install && cd ..
```

> **Catatan iOS:** `Podfile` menggunakan `min_ios_version_supported` (15.1 untuk RN 0.79). Jangan set manual ke `15.0` karena pod Hermes membutuhkan deployment target lebih tinggi. Jika `pod install` masih gagal, bersihkan cache pod lalu install ulang:
>
> ```bash
> cd ios
> rm -rf Pods Podfile.lock build
> pod install
> cd ..
> ```
>
> `pod install` juga membutuhkan `cmake` jika Hermes engine perlu dibangun ulang. Pastikan Xcode Command Line Tools sudah terpasang (`xcode-select --install`).

## Menjalankan Aplikasi

Jalankan Metro bundler:

```bash
npm start
```

### iOS

```bash
npm run ios
```

### Android

```bash
npm run android
```

Pastikan emulator/simulator sudah berjalan sebelum menjalankan perintah di atas.

## Type Check

```bash
npx tsc --noEmit
```

## Arsitektur

Aplikasi menggunakan pendekatan **layered architecture**:

```text
Screen (UI)
  └── Custom Hooks (useVehicleList, useVehicleDetail, useRoutes, useTrips)
        └── TanStack React Query (server state, cache, pagination)
              └── API Services (axios)
                    └── MBTA REST API v3
```

### Struktur Folder

```text
src/
├── api/           # Axios client & service MBTA API
├── components/    # UI reusable (Card, Map, Filter, Loading, Error)
├── constants/     # Konstanta API (BASE_URL, PAGE_SIZE)
├── hooks/         # Custom hooks berbasis React Query
├── navigation/    # React Navigation stack
├── screens/       # VehicleListScreen, VehicleDetailScreen
├── types/         # TypeScript types JSON:API MBTA
└── utils/         # Parser JSON:API, formatter, error message
```

### Alur Data

1. **List kendaraan** — `GET /vehicles?page[limit]=10&page[offset]=N&include=route,trip`
2. **Detail kendaraan** — `GET /vehicles/{id}?include=route,trip,stop`
3. **Filter rute** — `GET /routes?page[limit]=100`
4. **Filter trip** — `GET /trips?page[limit]=100&filter[route]=...`

### Strategi Filter

MBTA API memiliki keterbatasan pada `filter[trip]` yang tidak selalu bisa digabung dengan filter lain. Aplikasi menerapkan strategi:

| Kondisi | Query API |
|---|---|
| Trip dipilih | `filter[trip]` (prioritas) |
| Hanya rute dipilih | `filter[route]` |
| Rute + trip dipilih | `filter[trip]` + filter client-side berdasarkan rute |

### Pagination

- `page[limit]=10` per request
- Infinite scroll via `useInfiniteQuery`
- Pull-to-refresh me-reset data dari offset 0

## Peta (Leaflet via WebView)

Halaman detail menampilkan marker posisi kendaraan menggunakan Leaflet yang di-render di WebView. Tile map di-load dari OpenStreetMap CDN, sehingga **membutuhkan koneksi internet** saat membuka detail kendaraan.

## Tech Stack

- React Native CLI **0.79.0**
- TypeScript
- React Navigation (native stack)
- TanStack React Query v5
- Axios
- react-native-webview

## API Reference

- [Vehicle API](https://api-v3.mbta.com/docs/swagger/index.html#/Vehicle/ApiWeb_VehicleController_index)
- [Route API](https://api-v3.mbta.com/docs/swagger/index.html#/Route)
- [Trip API](https://api-v3.mbta.com/docs/swagger/index.html#/Trip)

## Lisensi

Project ini dibuat untuk keperluan assessment/freelance.
