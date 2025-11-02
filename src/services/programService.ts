import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, query, orderBy, where } from 'firebase/firestore';
import { db } from '../firebaseConfig';

export interface Program {
  id?: string;
  name: string;
  description: string;
  duration: string;
  mode: string;
  timing: string;
  price: number;
  features: string[];
  image?: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export const createProgram = async (programData: Omit<Program, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> => {
  try {
    const now = new Date().toISOString();
    // Filter out undefined fields to avoid Firebase errors
    const dataToStore = Object.fromEntries(
      Object.entries(programData).filter(([_, value]) => value !== undefined)
    );
    const docRef = await addDoc(collection(db, 'programs'), {
      ...dataToStore,
      createdAt: now,
      updatedAt: now,
    });
    return docRef.id;
  } catch (error: any) {
    throw new Error(error.message);
  }
};

export const getAllPrograms = async (includeInactive = false): Promise<Program[]> => {
  try {
    let q = query(collection(db, 'programs'), orderBy('createdAt', 'desc'));

    if (!includeInactive) {
      q = query(collection(db, 'programs'), where('active', '==', true), orderBy('createdAt', 'desc'));
    }

    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as Program));
  } catch (error: any) {
    throw new Error(error.message);
  }
};

export const getProgramById = async (id: string): Promise<Program | null> => {
  try {
    const querySnapshot = await getDocs(query(collection(db, 'programs'), where('__name__', '==', id)));
    if (!querySnapshot.empty) {
      const doc = querySnapshot.docs[0];
      return {
        id: doc.id,
        ...doc.data()
      } as Program;
    }
    return null;
  } catch (error: any) {
    throw new Error(error.message);
  }
};

export const updateProgram = async (id: string, updates: Partial<Program>): Promise<void> => {
  try {
    await updateDoc(doc(db, 'programs', id), {
      ...updates,
      updatedAt: new Date().toISOString(),
    });
  } catch (error: any) {
    throw new Error(error.message);
  }
};

export const deleteProgram = async (id: string): Promise<void> => {
  try {
    await deleteDoc(doc(db, 'programs', id));
  } catch (error: any) {
    throw new Error(error.message);
  }
};