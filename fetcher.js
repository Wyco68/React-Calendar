import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot,
} from "firebase/firestore";
import { db } from "./firebase";

// Real-time listener for events
export const subscribeEvents = (callback) => {
  const q = query(collection(db, "appointments"), orderBy("date"));
  const unsubscribe = onSnapshot(q, (querySnapshot) => {
    const allEvents = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    callback(allEvents);
  });
  return unsubscribe;
};

// Add event
export const addEvent = async (event) => {
  const docRef = await addDoc(collection(db, "appointments"), {
    ...event,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  // use Firestore id
  await updateDoc(docRef, { id: docRef.id });
};

// Update event
export const updateEvent = async (id, event) => {
  const ref = doc(db, "appointments", id);
  await updateDoc(ref, {
    ...event,
    updatedAt: serverTimestamp(),
  });
};

// Delete event
export const deleteEvent = async (id) => {
  const ref = doc(db, "appointments", id);
  await deleteDoc(ref);
};
