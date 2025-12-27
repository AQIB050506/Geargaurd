import { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } from 'firebase/data-connect';

export const connectorConfig = {
  connector: 'example',
  service: 'geargaurd',
  location: 'us-east4'
};

export const createEquipmentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateEquipment', inputVars);
}
createEquipmentRef.operationName = 'CreateEquipment';

export function createEquipment(dcOrVars, vars) {
  return executeMutation(createEquipmentRef(dcOrVars, vars));
}

export const listMaintenanceTasksForEquipmentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListMaintenanceTasksForEquipment', inputVars);
}
listMaintenanceTasksForEquipmentRef.operationName = 'ListMaintenanceTasksForEquipment';

export function listMaintenanceTasksForEquipment(dcOrVars, vars) {
  return executeQuery(listMaintenanceTasksForEquipmentRef(dcOrVars, vars));
}

export const updateMaintenanceTaskStatusRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateMaintenanceTaskStatus', inputVars);
}
updateMaintenanceTaskStatusRef.operationName = 'UpdateMaintenanceTaskStatus';

export function updateMaintenanceTaskStatus(dcOrVars, vars) {
  return executeMutation(updateMaintenanceTaskStatusRef(dcOrVars, vars));
}

export const listEquipmentsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListEquipments');
}
listEquipmentsRef.operationName = 'ListEquipments';

export function listEquipments(dc) {
  return executeQuery(listEquipmentsRef(dc));
}

