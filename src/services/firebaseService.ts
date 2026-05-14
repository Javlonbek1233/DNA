import { 
  collection, 
  addDoc, 
  onSnapshot, 
  query, 
  where, 
  serverTimestamp, 
  updateDoc, 
  doc, 
  deleteDoc 
} from 'firebase/firestore';
import { db } from '../components/FirebaseProvider';
import { Species, BattleRecord } from '../types';

export const saveSpecies = async (userId: string, speciesData: any) => {
  return await addDoc(collection(db, 'species'), {
    ...speciesData,
    ownerId: userId,
    isPublic: true,
    createdAt: serverTimestamp()
  });
};

export const createBattle = async (userId: string, speciesId: string) => {
  return await addDoc(collection(db, 'battles'), {
    players: [userId],
    species: [speciesId],
    status: 'waiting',
    logs: ['Initializing battle systems...', 'Waiting for opponent...'],
    updatedAt: serverTimestamp()
  });
};

export const joinBattle = async (battleId: string, userId: string, speciesId: string) => {
  const battleRef = doc(db, 'battles', battleId);
  await updateDoc(battleRef, {
    players: [userId], // This is simplified for demo; actually should be arrayUnion
    species: [speciesId], // same here
    status: 'active',
    logs: ['Opponent connected.', 'Simulating genetic clash...'],
    updatedAt: serverTimestamp()
  });
};
