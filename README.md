# AlbumSwipe

Tinder-style photo sorting app for building photo albums quickly.

Swipe **RIGHT** = keep  
Swipe **LEFT** = skip  

The app is **NON-DESTRUCTIVE**:
- No photos are deleted
- No photos are modified
- Rejected photos remain untouched

## Tech Stack
React Native (Expo)

Libraries:
- react-native
- expo
- react-native-gesture-handler
- react-native-reanimated

## Development

Run:

npx expo start

Test on a physical Android phone using **Expo Go**.

## Core UX

Swipe Right → Add photo to album  
Swipe Left → Skip photo  
Undo → revert last decision

Progress example:

12 / 250  
Selected: 8

## Phase Roadmap

### Phase 1 — Prototype
Uses sample images only.

Features:
- swipe photo
- keep / skip
- undo
- progress indicator
- review screen

### Phase 2 — Device Photos
Add:
- media library permission
- load device photos

### Phase 3 — Album Creation
Add:
- create album
- save selected photos

## Non-Destructive Guarantee

The app **must never delete user photos**.

Never use:
deletePhoto()
removeAsset()
modifyImage()

Only create a **new album containing selected photos**.

## Success Criteria

The prototype succeeds when:

1. App runs on Android phone
2. User can swipe photos
3. Selected photos appear in review screen
4. Undo works correctly