
# LLM Developer Instructions

This file describes how an LLM should work on the AlbumSwipe project.

## Objective

Implement a photo filtering mobile app where users swipe photos to select them for an album.

RIGHT swipe → keep  
LEFT swipe → skip

The system must be **non-destructive**.

## Working Rules

1. Work incrementally.
2. Ensure the project compiles after each change.
3. Never implement multiple phases simultaneously.
4. Never introduce photo deletion.

## Architecture

Project structure:

album-swipe/

App.tsx

data/
photos.ts

components/
SwipeCard.tsx
ProgressHeader.tsx
ActionBar.tsx

screens/
SortScreen.tsx
ReviewScreen.tsx

lib/
sessionManager.ts

## Progress Tracking

Use this checklist and update it.

### Setup

[x] Initialize Expo project  
[x] Install gesture libraries  
[x] Verify Expo Go connection  
[x] Add sample images  

### Core UI

[x] Sort screen  
[x] Progress indicator  
[x] Keep button  
[x] Skip button  
[x] Undo button  

### Swipe Interaction

[x] Implement swipe gesture  
[x] Right swipe detection  
[x] Left swipe detection  
[x] Snap-back animation  
[x] Swipe threshold logic  

### Review Screen

[x] Grid display of selected photos  
[x] Back button  
[x] Interactive photo grid (tap to view full res)  
[x] Multi-select functionality  
[x] Selection actions (remove from album, etc.)  
[x] Full-screen image viewer  

### Phase 2 — Device Photos

[ ] Media library permission  
[ ] Load device photos  
[ ] Replace sample images with real photos  

### Phase 3 — Album Creation

[ ] Create album functionality  
[ ] Save selected photos to album  
[ ] Album management UI  

## Reporting Format

After completing a task the LLM must report:

### Task Completed

Task: <task name>

Files Modified:
- file1
- file2

Result:
Description of what works.

Progress Updated:
Which checklist items changed.

## Coding Standards

Use:

- TypeScript
- Functional React components
- React hooks

Naming:

camelCase → functions  
PascalCase → components  
UPPER_CASE → constants

## Safety

Never delete or modify user photos.
The app must only create a new album with selected photos.