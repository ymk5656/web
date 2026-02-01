import {
  collection,
  doc,
  setDoc,
  getDocs,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from './firebase'

export interface UserData {
  uid: string
  email: string
  displayName: string
  photoURL?: string
  lastSeen: unknown
}

export const saveUser = async (user: {
  uid: string
  email: string | null
  displayName: string | null
  photoURL: string | null
}): Promise<void> => {
  const userRef = doc(db, 'users', user.uid)
  await setDoc(userRef, {
    uid: user.uid,
    email: user.email || '',
    displayName: user.displayName || user.email?.split('@')[0] || 'User',
    photoURL: user.photoURL || '',
    lastSeen: serverTimestamp(),
  }, { merge: true })
}

export const getOtherUsers = async (currentUserId: string): Promise<UserData[]> => {
  const usersRef = collection(db, 'users')
  const snapshot = await getDocs(usersRef)
  const allUsers = snapshot.docs.map((doc) => doc.data() as UserData)
  return allUsers.filter((user) => user.uid !== currentUserId)
}
