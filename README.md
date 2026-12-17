# GalleryAuth — React Native Mobile Application

A production-grade mobile application built with **React Native (Expo SDK 57)** and **TypeScript (Strict Mode)**. The application features a client-side authentication flow, profile management, and an image gallery dashboard powered by the public **Picsum Photos API**. this is a task based project . 

---

## 📱 Features

### 1. Authentication & Security
- **Registration**: Full form with validation using **React Hook Form** and **Zod** schema.
  - Fields: Full Name, Email, Gender (Radio selection), Mobile Number (exact 10 digits), Address, City (searchable modal picker from 30 Indian cities), Password (min 6 chars), and Confirm Password.
  - Client-side password hashing via **SHA-256** (`expo-crypto`). Plaintext passwords are never stored.
  - Prevents duplicate registrations with existing emails.
- **Login**: Validates credentials against stored users with unified, secure error messaging.
- **Session Persistence**: Centralized Zustand store rehydrates session on app launch with splash/loading state gating.

### 2. Gallery Dashboard (Home)
- **Picsum Photos API Integration**: Paginated image fetching (`GET https://picsum.photos/v2/list?page={n}&limit=20`).
- **Infinite Scrolling**: FlatList with `onEndReached` trigger and loading footer.
- **Pull-to-Refresh**: Reset pagination to page 1 with in-flight request deduplication guarded by `isFetchingRef`.
- **Image Cards**: High-performance thumbnails rendered with `expo-image`, blurhash placeholders, author metadata, ID badge, and instant favorite toggle.
- **Error Handling**: Friendly empty and error states with a retry button.

### 3. Search & Filtering
- **Live Search**: Debounced search bar (300ms via custom `useDebouncedValue` hook) filtering loaded images by author name (case-insensitive).
- **Filter Chips**: `All`, `A–M`, and `N–Z` category filters based on author initial.
- **Composable Filtering**: Filter chip narrows the dataset and search query narrows it further in a single memoized calculation.

### 4. Favorites System
- **O(1) Lookup**: Persisted favorites stored as a map (`Record<string, GalleryImage>`) in AsyncStorage.
- **Instant Reactive Sync**: Toggling favorites in the gallery, search results, or details screen updates the dedicated Favorites screen immediately.
- **Dedicated Favorites Screen**: Shows all favorited items with independent search filtering and empty state CTA back to gallery.

### 5. Image Details & Actions
- **Full-Screen Viewer**: Full-resolution image presentation with author, image ID, and dimensions.
- **Download to Gallery**: Downloads image to cache using `expo-file-system` and saves to the device photo library via `expo-media-library` with permissions handling.
- **Native Sharing**: Share image links using native system share sheet via `expo-sharing`.

### 6. Profile & Theming
- **Profile Display**: Displays user credentials, avatar, and contact details.
- **Edit Profile**: Pre-filled form with Zod schema validation to update personal details.
- **Avatar Selection**: Choose between 8 predefined avatar icons.
- **Dark Mode**: Persistent theme mode (`light`, `dark`, `system`) with instant UI updates across the entire app.
- **Safe Logout**: Confirmation dialog before clearing session tokens.

---

## 🏗️ Architecture & Folder Structure

The project follows a clean separation of concerns:

```
GalleryAuth/
├── App.tsx                     # Application entry point & theme provider wrapper
├── eas.json                    # EAS build configuration for Android APK
├── jest.config.js              # Jest configuration
├── tsconfig.json               # Strict TypeScript configuration
├── __tests__/                  # Unit test suite
│   ├── validators.test.ts      # Zod schema validation tests
│   ├── formatters.test.ts      # Formatting & ID generation tests
│   ├── galleryStore.test.ts    # Gallery store & deduplication tests
│   └── favoritesStore.test.ts  # Favorites persistence & toggle tests
└── src/
    ├── api/                    # Network layer
    │   ├── client.ts           # Fetch API wrapper
    │   └── picsum.ts           # Picsum Photos API endpoint functions
    ├── components/             # Reusable, atomic UI components
    │   ├── Avatar.tsx          # User avatar & fallback initials
    │   ├── AvatarPicker.tsx    # 8-option avatar selection grid
    │   ├── Button.tsx          # Themed button with loading states
    │   ├── CityPicker.tsx      # Modal search picker for Indian cities
    │   ├── ConfirmDialog.tsx   # Reusable confirmation modal
    │   ├── EmptyState.tsx      # Empty & error state placeholder
    │   ├── FilterChips.tsx     # Author category filter chips
    │   ├── IconButton.tsx      # Action button with vector icons
    │   ├── ImageCard.tsx       # 2-column image card with expo-image
    │   ├── Input.tsx           # Themed text input with field errors
    │   ├── LoadingSpinner.tsx  # Themed activity indicator
    │   ├── RadioGroup.tsx      # Gender selection radio buttons
    │   ├── SearchBar.tsx       # Search bar with clear button
    │   └── Toast.tsx           # Animated toast notification provider
    ├── hooks/                  # Custom business logic hooks
    │   ├── useAuth.ts          # Auth state machine & credential verification
    │   ├── useDebouncedValue.ts# Generic debounce hook
    │   ├── useImageActions.ts  # Download & share capabilities
    │   └── usePaginatedFetch.ts# Infinite scroll pagination with dedupe guard
    ├── navigation/             # React Navigation setup
    │   ├── AppTabs.tsx         # Bottom tab navigator (Home, Favorites, Profile)
    │   ├── AuthStack.tsx       # Unauthenticated stack (Login, Register)
    │   ├── FavoritesStack.tsx  # Favorites stack with ImageDetails
    │   ├── HomeStack.tsx       # Gallery stack with ImageDetails
    │   ├── ProfileStack.tsx    # Profile stack with EditProfile
    │   └── RootNavigator.tsx   # Session-gated root navigator
    ├── storage/                # Local storage layer
    │   └── index.ts            # AsyncStorage wrapper with namespaced keys
    ├── stores/                 # Centralized Zustand stores
    │   ├── authStore.ts        # Session authentication state (persisted)
    │   ├── userStore.ts        # User records & profiles (persisted)
    │   ├── favoritesStore.ts   # Favorited images map (persisted)
    │   ├── galleryStore.ts     # Gallery pagination cache (in-memory)
    │   └── settingsStore.ts    # App theme & preferences (persisted)
    ├── theme/                  # Design system tokens & context
    │   ├── colors.ts           # Light & dark color palettes
    │   ├── spacing.ts          # Spacing, typography, and border radius scales
    │   └── ThemeContext.tsx    # React theme context & useTheme hook
    ├── types/                  # TypeScript interfaces & navigation types
    │   ├── index.ts            # Shared models (User, GalleryImage, NavParams)
    │   └── navigation.ts       # Navigation type exports
    └── utils/                  # Utility helpers & validators
        ├── cities.ts           # Static list of Indian cities
        ├── formatters.ts       # Text and URL formatting helpers
        ├── hash.ts             # SHA-256 password hashing & verification
        └── validators.ts       # Zod schemas (register, login, editProfile)
```

### Core Architectural Principles
1. **No direct AsyncStorage in components**: All persistence is managed either via the `storageService` or Zustand `persist` middleware.
2. **No direct `fetch` in components**: Networking is isolated to `api/` and consumed via custom hooks like `usePaginatedFetch`.
3. **Thin screens, pure logic**: Screen components orchestrate UI, while business logic lives in stores and custom hooks.

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or newer)
- npm or yarn
- Expo Go app on your physical device or an Android/iOS emulator

### Installation
1. Navigate to the project directory:
   ```bash
   cd GalleryAuth
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the App
Start the Expo development server:
```bash
npx expo start
```
- Press `a` to open on an Android emulator or connected device.
- Press `i` to open on an iOS simulator (macOS required).
- Scan the QR code with **Expo Go** on Android or iOS.

---

## 🧪 Testing

Run the test suite using Jest:
```bash
npm test
```

### Test Coverage Highlights
- **Validation tests (`validators.test.ts`)**: Tests valid registrations, short passwords, password mismatch, invalid emails, and 10-digit mobile number constraints.
- **Favorites store tests (`favoritesStore.test.ts`)**: Tests adding, removing, toggling, and clearing favorites.
- **Gallery store tests (`galleryStore.test.ts`)**: Tests pagination increment, image appending, and deduplication by ID.
- **Formatting tests (`formatters.test.ts`)**: Tests capitalize, truncate, and URL formatting utilities.

---

## 📦 Building Android APK (EAS Build)

The project includes pre-configured `eas.json` for building a standalone APK:

1. Install EAS CLI globally if you haven't already:
   ```bash
   npm install -g eas-cli
   ```
2. Log in to your Expo account:
   ```bash
   eas login
   ```
3. Trigger the preview APK build:
   ```bash
   eas build -p android --profile preview
   ```
4. Once the build completes, download the signed `.apk` file directly from the link provided in the terminal.

---

## 🛡️ Error Handling & Edge Cases Handled

- **Network Failures**: Gallery displays a retry button with preserved data.
- **Duplicate Registration**: Checks against existing emails in local storage before allowing account creation.
- **Invalid Credentials**: Generic "Invalid email or password" error prevents credential enumeration.
- **Missing Permissions**: Gracefully informs the user if media library permission is denied when saving images.
- **List Deduplication**: In-flight pagination ref guard prevents duplicate requests on rapid scrolls, and store logic deduplicates images by ID.
