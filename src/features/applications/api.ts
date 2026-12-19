import {
  collection,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
} from "firebase/firestore";
import { db } from "../../lib/firebase";
import type { Application, ApplicationInput } from "../../types/application";

const col = (uid: string) => collection(db, "users", uid, "applications");

export const addApplication = (uid: string, data: ApplicationInput) =>
  addDoc(col(uid), { ...data, createdAt: Date.now() });

export const updateApplication = (
  uid: string,
  id: string,
  data: Partial<ApplicationInput>,
) => updateDoc(doc(db, "users", uid, "applications", id), data);

export const deleteApplication = (uid: string, id: string) =>
  deleteDoc(doc(db, "users", uid, "applications", id));

export const restoreApplication = (uid: string, app: Application) => {
  const { id, ...data } = app;
  return setDoc(doc(db, "users", uid, "applications", id), data);
};

export const subscribeApplications = (
  uid: string,
  cb: (apps: Application[]) => void,
  onError: (err: Error) => void,
) =>
  onSnapshot(
    query(col(uid), orderBy("createdAt", "desc")),
    (snap) =>
      cb(
        snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<Application, "id">),
        })),
      ),
    onError,
  );
