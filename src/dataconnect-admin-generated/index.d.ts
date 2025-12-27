import { ConnectorConfig, DataConnect, OperationOptions, ExecuteOperationResponse } from 'firebase-admin/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;


export interface CreateEquipmentData {
  equipment_insert: Equipment_Key;
}

export interface CreateEquipmentVariables {
  name: string;
  location: string;
  serialNumber: string;
  status: string;
}

export interface Equipment_Key {
  id: UUIDString;
  __typename?: 'Equipment_Key';
}

export interface ListEquipmentsData {
  equipments: ({
    id: UUIDString;
    name: string;
    location: string;
    serialNumber: string;
    status: string;
  } & Equipment_Key)[];
}

export interface ListMaintenanceTasksForEquipmentData {
  maintenanceTasks: ({
    id: UUIDString;
    title: string;
    description: string;
    priority: string;
    scheduledDate: DateString;
    status: string;
  } & MaintenanceTask_Key)[];
}

export interface ListMaintenanceTasksForEquipmentVariables {
  equipmentId: UUIDString;
}

export interface MaintenanceLog_Key {
  id: UUIDString;
  __typename?: 'MaintenanceLog_Key';
}

export interface MaintenanceTask_Key {
  id: UUIDString;
  __typename?: 'MaintenanceTask_Key';
}

export interface TeamMember_Key {
  teamId: UUIDString;
  userId: UUIDString;
  __typename?: 'TeamMember_Key';
}

export interface Team_Key {
  id: UUIDString;
  __typename?: 'Team_Key';
}

export interface UpdateMaintenanceTaskStatusData {
  maintenanceTask_update?: MaintenanceTask_Key | null;
}

export interface UpdateMaintenanceTaskStatusVariables {
  id: UUIDString;
  status: string;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

/** Generated Node Admin SDK operation action function for the 'CreateEquipment' Mutation. Allow users to execute without passing in DataConnect. */
export function createEquipment(dc: DataConnect, vars: CreateEquipmentVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateEquipmentData>>;
/** Generated Node Admin SDK operation action function for the 'CreateEquipment' Mutation. Allow users to pass in custom DataConnect instances. */
export function createEquipment(vars: CreateEquipmentVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateEquipmentData>>;

/** Generated Node Admin SDK operation action function for the 'ListMaintenanceTasksForEquipment' Query. Allow users to execute without passing in DataConnect. */
export function listMaintenanceTasksForEquipment(dc: DataConnect, vars: ListMaintenanceTasksForEquipmentVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListMaintenanceTasksForEquipmentData>>;
/** Generated Node Admin SDK operation action function for the 'ListMaintenanceTasksForEquipment' Query. Allow users to pass in custom DataConnect instances. */
export function listMaintenanceTasksForEquipment(vars: ListMaintenanceTasksForEquipmentVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListMaintenanceTasksForEquipmentData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateMaintenanceTaskStatus' Mutation. Allow users to execute without passing in DataConnect. */
export function updateMaintenanceTaskStatus(dc: DataConnect, vars: UpdateMaintenanceTaskStatusVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateMaintenanceTaskStatusData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateMaintenanceTaskStatus' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateMaintenanceTaskStatus(vars: UpdateMaintenanceTaskStatusVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateMaintenanceTaskStatusData>>;

/** Generated Node Admin SDK operation action function for the 'ListEquipments' Query. Allow users to execute without passing in DataConnect. */
export function listEquipments(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<ListEquipmentsData>>;
/** Generated Node Admin SDK operation action function for the 'ListEquipments' Query. Allow users to pass in custom DataConnect instances. */
export function listEquipments(options?: OperationOptions): Promise<ExecuteOperationResponse<ListEquipmentsData>>;

