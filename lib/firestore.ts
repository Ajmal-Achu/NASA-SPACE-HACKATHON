import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  updateDoc,
  increment,
} from 'firebase/firestore';
import { db } from './firebase';
import { Design } from '@/types';

// Save design to Firestore
export async function saveDesignToFirestore(design: Design, userId: string): Promise<void> {
  const designRef = doc(db, 'designs', design.id);
  const designData = {
    ...design,
    userId,
    updatedAt: new Date().toISOString(),
  };
  
  await setDoc(designRef, designData);

  // Update user stats
  const userRef = doc(db, 'users', userId);
  await updateDoc(userRef, {
    totalDesigns: increment(1),
    bestScore: design.validation.scores.overall,
  });
}

// Get user's designs from Firestore
export async function getUserDesigns(userId: string): Promise<Design[]> {
  const designsRef = collection(db, 'designs');
  const q = query(
    designsRef,
    where('userId', '==', userId),
    orderBy('updatedAt', 'desc')
  );
  
  const querySnapshot = await getDocs(q);
  const designs: Design[] = [];
  
  querySnapshot.forEach((doc) => {
    designs.push(doc.data() as Design);
  });
  
  return designs;
}

// Get single design
export async function getDesign(designId: string): Promise<Design | null> {
  const designRef = doc(db, 'designs', designId);
  const designDoc = await getDoc(designRef);
  
  if (designDoc.exists()) {
    return designDoc.data() as Design;
  }
  
  return null;
}

// Update design
export async function updateDesign(designId: string, updates: Partial<Design>): Promise<void> {
  const designRef = doc(db, 'designs', designId);
  await updateDoc(designRef, {
    ...updates,
    updatedAt: new Date().toISOString(),
  });
}

// Delete design
export async function deleteDesignFromFirestore(designId: string): Promise<void> {
  const designRef = doc(db, 'designs', designId);
  await deleteDoc(designRef);
}

// Get public designs (leaderboard)
export async function getTopDesigns(limitCount: number = 10): Promise<Design[]> {
  const designsRef = collection(db, 'designs');
  const q = query(
    designsRef,
    where('isPublic', '==', true),
    orderBy('validation.scores.overall', 'desc'),
    limit(limitCount)
  );
  
  const querySnapshot = await getDocs(q);
  const designs: Design[] = [];
  
  querySnapshot.forEach((doc) => {
    designs.push(doc.data() as Design);
  });
  
  return designs;
}

// Share design (make public)
export async function shareDesign(designId: string): Promise<string> {
  const designRef = doc(db, 'designs', designId);
  await updateDoc(designRef, {
    isPublic: true,
    sharedAt: new Date().toISOString(),
  });
  
  return `${window.location.origin}/shared/${designId}`;
}

// Get shared design
export async function getSharedDesign(designId: string): Promise<Design | null> {
  const designRef = doc(db, 'designs', designId);
  const designDoc = await getDoc(designRef);
  
  if (designDoc.exists() && designDoc.data().isPublic) {
    return designDoc.data() as Design;
  }
  
  return null;
}
