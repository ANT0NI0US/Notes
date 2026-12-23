# Notes

A note-taking app with a rich-text editor. Create, format, save, and update notes from a sidebar list, with formatting (bold, lists, headings, etc.) powered by react-quill-new.

**Live:** https://notes-phi-nine-91.vercel.app/

## Stack
- React 19, TypeScript, Vite
- Zustand for state management
- react-quill-new for the rich-text editor
- Tailwind CSS v4

## Getting Started
```bash
npm install
npm run dev
```
Open [http://localhost:5173](http://localhost:5173).

## Project Structure
```
src/
  App.tsx             # Editor + layout
  components/
    Sidebar.tsx       # Note list, create/select/delete
  store.ts            # Zustand store for notes state
```
