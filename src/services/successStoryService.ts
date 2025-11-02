import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, query, orderBy, where } from 'firebase/firestore';
import { db } from '../firebaseConfig';

export interface SuccessStory {
  id?: string;
  studentName: string;
  entryRecommended: string;
  batch?: string;
  story: string;
  fullStory?: string;
  photoUrl?: string;
  photoFile?: File;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export const createSuccessStory = async (storyData: Omit<SuccessStory, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> => {
  try {
    const now = new Date().toISOString();
    // Remove photoFile from data as it can't be stored in Firestore directly
    const { photoFile, ...dataToStore } = storyData;
    const docRef = await addDoc(collection(db, 'enliftSuccessStories'), {
      ...dataToStore,
      createdAt: now,
      updatedAt: now,
    });
    return docRef.id;
  } catch (error: any) {
    throw new Error(error.message);
  }
};

export const getAllSuccessStories = async (includeUnpublished = false): Promise<SuccessStory[]> => {
  try {
    let q = query(collection(db, 'enliftSuccessStories'), orderBy('createdAt', 'desc'));

    if (!includeUnpublished) {
      q = query(collection(db, 'enliftSuccessStories'), where('published', '==', true), orderBy('createdAt', 'desc'));
    }

    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as SuccessStory));
  } catch (error: any) {
    throw new Error(error.message);
  }
};

export const getSuccessStoryById = async (id: string): Promise<SuccessStory | null> => {
  try {
    const querySnapshot = await getDocs(query(collection(db, 'enliftSuccessStories'), where('__name__', '==', id)));
    if (!querySnapshot.empty) {
      const doc = querySnapshot.docs[0];
      return {
        id: doc.id,
        ...doc.data()
      } as SuccessStory;
    }
    return null;
  } catch (error: any) {
    throw new Error(error.message);
  }
};

export const updateSuccessStory = async (id: string, updates: Partial<SuccessStory>): Promise<void> => {
  try {
    await updateDoc(doc(db, 'enliftSuccessStories', id), {
      ...updates,
      updatedAt: new Date().toISOString(),
    });
  } catch (error: any) {
    throw new Error(error.message);
  }
};

export const deleteSuccessStory = async (id: string): Promise<void> => {
  try {
    await deleteDoc(doc(db, 'enliftSuccessStories', id));
  } catch (error: any) {
    throw new Error(error.message);
  }
};