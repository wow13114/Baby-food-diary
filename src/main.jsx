import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { db } from './firebase.js'
import { doc, getDoc, setDoc } from 'firebase/firestore'

// window.storage → Firestore (부부 공유!)
window.storage = {
  get: async (key) => {
    try {
      const snap = await getDoc(doc(db, 'bfd', key));
      return snap.exists() ? { key, value: snap.data().value } : null;
    } catch(e) { return null; }
  },
  set: async (key, value) => {
    try {
      await setDoc(doc(db, 'bfd', key), { value });
      return { key, value };
    } catch(e) { return null; }
  },
  delete: async (key) => {
    try {
      await setDoc(doc(db, 'bfd', key), { deleted: true });
      return { key, deleted: true };
    } catch(e) { return null; }
  },
  list: async (prefix) => {
    return { keys: [] };
  },
};

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode><App /></React.StrictMode>
)
