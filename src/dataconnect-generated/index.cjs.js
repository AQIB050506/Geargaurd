const { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'example',
  service: 'geargaurd',
  location: 'us-east4'
};
exports.connectorConfig = connectorConfig;

const createEquipmentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateEquipment', inputVars);
}
createEquipmentRef.operationName = 'CreateEquipment';
exports.createEquipmentRef = createEquipmentRef;

exports.createEquipment = function createEquipment(dcOrVars, vars) {
  return executeMutation(createEquipmentRef(dcOrVars, vars));
};

const listMaintenanceTasksForEquipmentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListMaintenanceTasksForEquipment', inputVars);
}
listMaintenanceTasksForEquipmentRef.operationName = 'ListMaintenanceTasksForEquipment';
exports.listMaintenanceTasksForEquipmentRef = listMaintenanceTasksForEquipmentRef;

exports.listMaintenanceTasksForEquipment = function listMaintenanceTasksForEquipment(dcOrVars, vars) {
  return executeQuery(listMaintenanceTasksForEquipmentRef(dcOrVars, vars));
};

const updateMaintenanceTaskStatusRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateMaintenanceTaskStatus', inputVars);
}
updateMaintenanceTaskStatusRef.operationName = 'UpdateMaintenanceTaskStatus';
exports.updateMaintenanceTaskStatusRef = updateMaintenanceTaskStatusRef;

exports.updateMaintenanceTaskStatus = function updateMaintenanceTaskStatus(dcOrVars, vars) {
  return executeMutation(updateMaintenanceTaskStatusRef(dcOrVars, vars));
};

const listEquipmentsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListEquipments');
}
listEquipmentsRef.operationName = 'ListEquipments';
exports.listEquipmentsRef = listEquipmentsRef;

exports.listEquipments = function listEquipments(dc) {
  return executeQuery(listEquipmentsRef(dc));
};
