import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, query, orderBy, where } from 'firebase/firestore';
import { db } from '../firebaseConfig';

export interface BlogPost {
  id?: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  readTime: string;
  image?: string;
  tags: string[];
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export const createBlogPost = async (blogData: Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> => {
  try {
    const now = new Date().toISOString();
    // Filter out undefined fields to avoid Firebase errors
    const dataToStore = Object.fromEntries(
      Object.entries(blogData).filter(([_, value]) => value !== undefined)
    );
    const docRef = await addDoc(collection(db, 'blogs'), {
      ...dataToStore,
      createdAt: now,
      updatedAt: now,
    });
    return docRef.id;
  } catch (error: any) {
    throw new Error(error.message);
  }
};

export const getAllBlogPosts = async (includeUnpublished = false): Promise<BlogPost[]> => {
  try {
    let q = query(collection(db, 'blogs'), orderBy('createdAt', 'desc'));

    if (!includeUnpublished) {
      q = query(collection(db, 'blogs'), where('published', '==', true), orderBy('createdAt', 'desc'));
    }

    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as BlogPost));
  } catch (error: any) {
    throw new Error(error.message);
  }
};

export const getBlogPostById = async (id: string): Promise<BlogPost | null> => {
  try {
    const querySnapshot = await getDocs(query(collection(db, 'blogs'), where('__name__', '==', id)));
    if (!querySnapshot.empty) {
      const doc = querySnapshot.docs[0];
      return {
        id: doc.id,
        ...doc.data()
      } as BlogPost;
    }
    return null;
  } catch (error: any) {
    throw new Error(error.message);
  }
};

export const updateBlogPost = async (id: string, updates: Partial<BlogPost>): Promise<void> => {
  try {
    await updateDoc(doc(db, 'blogs', id), {
      ...updates,
      updatedAt: new Date().toISOString(),
    });
  } catch (error: any) {
    throw new Error(error.message);
  }
};

export const deleteBlogPost = async (id: string): Promise<void> => {
  try {
    await deleteDoc(doc(db, 'blogs', id));
  } catch (error: any) {
    throw new Error(error.message);
  }
};

export const getBlogPostsByCategory = async (category: string): Promise<BlogPost[]> => {
  try {
    const q = query(
      collection(db, 'blogs'),
      where('category', '==', category),
      where('published', '==', true),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as BlogPost));
  } catch (error: any) {
    throw new Error(error.message);
  }
};