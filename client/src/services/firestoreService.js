import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where,
  serverTimestamp,
  setDoc
} from 'firebase/firestore';
import { db } from '../firebase/config';

// Save maintenance request
export const saveMaintenanceRequest = async (data) => {
  try {
    if (data.id) {
      // Update existing
      const docRef = doc(db, 'maintenanceRequests', data.id);
      await updateDoc(docRef, {
        ...data,
        updatedAt: serverTimestamp()
      });
      return { id: data.id, ...data };
    } else {
      // Create new
      const docRef = await addDoc(collection(db, 'maintenanceRequests'), {
        ...data,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return { id: docRef.id, ...data };
    }
  } catch (error) {
    console.error('Error saving maintenance request:', error);
    throw error;
  }
};

// Get all maintenance requests
export const getMaintenanceRequests = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'maintenanceRequests'));
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error getting maintenance requests:', error);
    throw error;
  }
};

// Save equipment
export const saveEquipment = async (data) => {
  try {
    if (data.id) {
      const docRef = doc(db, 'equipment', data.id);
      await updateDoc(docRef, {
        ...data,
        updatedAt: serverTimestamp()
      });
      return { id: data.id, ...data };
    } else {
      const docRef = await addDoc(collection(db, 'equipment'), {
        ...data,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return { id: docRef.id, ...data };
    }
  } catch (error) {
    console.error('Error saving equipment:', error);
    throw error;
  }
};

// Get all equipment
export const getEquipment = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'equipment'));
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error getting equipment:', error);
    throw error;
  }
};

// Save work center
export const saveWorkCenter = async (data) => {
  try {
    if (data.id) {
      const docRef = doc(db, 'workCenters', data.id);
      await updateDoc(docRef, {
        ...data,
        updatedAt: serverTimestamp()
      });
      return { id: data.id, ...data };
    } else {
      const docRef = await addDoc(collection(db, 'workCenters'), {
        ...data,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return { id: docRef.id, ...data };
    }
  } catch (error) {
    console.error('Error saving work center:', error);
    throw error;
  }
};

// Get all work centers
export const getWorkCenters = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'workCenters'));
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error getting work centers:', error);
    throw error;
  }
};

// Save machine tool/component
export const saveMachineTool = async (data) => {
  try {
    if (data.id) {
      const docRef = doc(db, 'machineTools', data.id);
      await updateDoc(docRef, {
        ...data,
        updatedAt: serverTimestamp()
      });
      return { id: data.id, ...data };
    } else {
      const docRef = await addDoc(collection(db, 'machineTools'), {
        ...data,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return { id: docRef.id, ...data };
    }
  } catch (error) {
    console.error('Error saving machine tool:', error);
    throw error;
  }
};

// Get all machine tools
export const getMachineTools = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'machineTools'));
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error getting machine tools:', error);
    throw error;
  }
};

// Save team
export const saveTeam = async (data) => {
  try {
    if (data.id) {
      const docRef = doc(db, 'teams', data.id);
      await updateDoc(docRef, {
        ...data,
        updatedAt: serverTimestamp()
      });
      return { id: data.id, ...data };
    } else {
      const docRef = await addDoc(collection(db, 'teams'), {
        ...data,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return { id: docRef.id, ...data };
    }
  } catch (error) {
    console.error('Error saving team:', error);
    throw error;
  }
};

// Get all teams
export const getTeams = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'teams'));
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error getting teams:', error);
    throw error;
  }
};

// Save equipment category
export const saveEquipmentCategory = async (data) => {
  try {
    if (data.id) {
      const docRef = doc(db, 'equipmentCategories', data.id);
      await updateDoc(docRef, {
        ...data,
        updatedAt: serverTimestamp()
      });
      return { id: data.id, ...data };
    } else {
      const docRef = await addDoc(collection(db, 'equipmentCategories'), {
        ...data,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return { id: docRef.id, ...data };
    }
  } catch (error) {
    console.error('Error saving equipment category:', error);
    throw error;
  }
};

// Get all equipment categories
export const getEquipmentCategories = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'equipmentCategories'));
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error getting equipment categories:', error);
    throw error;
  }
};

// Save work order
export const saveWorkOrder = async (data) => {
  try {
    if (data.id) {
      const docRef = doc(db, 'workOrders', data.id);
      await updateDoc(docRef, {
        ...data,
        updatedAt: serverTimestamp()
      });
      return { id: data.id, ...data };
    } else {
      const docRef = await addDoc(collection(db, 'workOrders'), {
        ...data,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return { id: docRef.id, ...data };
    }
  } catch (error) {
    console.error('Error saving work order:', error);
    throw error;
  }
};

// Get all work orders
export const getWorkOrders = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'workOrders'));
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error getting work orders:', error);
    throw error;
  }
};

// Delete any document
export const deleteDocument = async (collectionName, docId) => {
  try {
    await deleteDoc(doc(db, collectionName, docId));
    return true;
  } catch (error) {
    console.error(`Error deleting ${collectionName}:`, error);
    throw error;
  }
};

