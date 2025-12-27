const { validateAdminArgs } = require('firebase-admin/data-connect');

const connectorConfig = {
  connector: 'example',
  serviceId: 'geargaurd',
  location: 'us-east4'
};
exports.connectorConfig = connectorConfig;

function createEquipment(dcOrVarsOrOptions, varsOrOptions, options) {
  const { dc: dcInstance, vars: inputVars, options: inputOpts} = validateAdminArgs(connectorConfig, dcOrVarsOrOptions, varsOrOptions, options, true, true);
  dcInstance.useGen(true);
  return dcInstance.executeMutation('CreateEquipment', inputVars, inputOpts);
}
exports.createEquipment = createEquipment;

function listMaintenanceTasksForEquipment(dcOrVarsOrOptions, varsOrOptions, options) {
  const { dc: dcInstance, vars: inputVars, options: inputOpts} = validateAdminArgs(connectorConfig, dcOrVarsOrOptions, varsOrOptions, options, true, true);
  dcInstance.useGen(true);
  return dcInstance.executeQuery('ListMaintenanceTasksForEquipment', inputVars, inputOpts);
}
exports.listMaintenanceTasksForEquipment = listMaintenanceTasksForEquipment;

function updateMaintenanceTaskStatus(dcOrVarsOrOptions, varsOrOptions, options) {
  const { dc: dcInstance, vars: inputVars, options: inputOpts} = validateAdminArgs(connectorConfig, dcOrVarsOrOptions, varsOrOptions, options, true, true);
  dcInstance.useGen(true);
  return dcInstance.executeMutation('UpdateMaintenanceTaskStatus', inputVars, inputOpts);
}
exports.updateMaintenanceTaskStatus = updateMaintenanceTaskStatus;

function listEquipments(dcOrOptions, options) {
  const { dc: dcInstance, options: inputOpts} = validateAdminArgs(connectorConfig, dcOrOptions, options, undefined);
  dcInstance.useGen(true);
  return dcInstance.executeQuery('ListEquipments', undefined, inputOpts);
}
exports.listEquipments = listEquipments;

