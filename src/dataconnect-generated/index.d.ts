import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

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

interface CreateEquipmentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateEquipmentVariables): MutationRef<CreateEquipmentData, CreateEquipmentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateEquipmentVariables): MutationRef<CreateEquipmentData, CreateEquipmentVariables>;
  operationName: string;
}
export const createEquipmentRef: CreateEquipmentRef;

export function createEquipment(vars: CreateEquipmentVariables): MutationPromise<CreateEquipmentData, CreateEquipmentVariables>;
export function createEquipment(dc: DataConnect, vars: CreateEquipmentVariables): MutationPromise<CreateEquipmentData, CreateEquipmentVariables>;

interface ListMaintenanceTasksForEquipmentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListMaintenanceTasksForEquipmentVariables): QueryRef<ListMaintenanceTasksForEquipmentData, ListMaintenanceTasksForEquipmentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListMaintenanceTasksForEquipmentVariables): QueryRef<ListMaintenanceTasksForEquipmentData, ListMaintenanceTasksForEquipmentVariables>;
  operationName: string;
}
export const listMaintenanceTasksForEquipmentRef: ListMaintenanceTasksForEquipmentRef;

export function listMaintenanceTasksForEquipment(vars: ListMaintenanceTasksForEquipmentVariables): QueryPromise<ListMaintenanceTasksForEquipmentData, ListMaintenanceTasksForEquipmentVariables>;
export function listMaintenanceTasksForEquipment(dc: DataConnect, vars: ListMaintenanceTasksForEquipmentVariables): QueryPromise<ListMaintenanceTasksForEquipmentData, ListMaintenanceTasksForEquipmentVariables>;

interface UpdateMaintenanceTaskStatusRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateMaintenanceTaskStatusVariables): MutationRef<UpdateMaintenanceTaskStatusData, UpdateMaintenanceTaskStatusVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateMaintenanceTaskStatusVariables): MutationRef<UpdateMaintenanceTaskStatusData, UpdateMaintenanceTaskStatusVariables>;
  operationName: string;
}
export const updateMaintenanceTaskStatusRef: UpdateMaintenanceTaskStatusRef;

export function updateMaintenanceTaskStatus(vars: UpdateMaintenanceTaskStatusVariables): MutationPromise<UpdateMaintenanceTaskStatusData, UpdateMaintenanceTaskStatusVariables>;
export function updateMaintenanceTaskStatus(dc: DataConnect, vars: UpdateMaintenanceTaskStatusVariables): MutationPromise<UpdateMaintenanceTaskStatusData, UpdateMaintenanceTaskStatusVariables>;

interface ListEquipmentsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListEquipmentsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListEquipmentsData, undefined>;
  operationName: string;
}
export const listEquipmentsRef: ListEquipmentsRef;

export function listEquipments(): QueryPromise<ListEquipmentsData, undefined>;
export function listEquipments(dc: DataConnect): QueryPromise<ListEquipmentsData, undefined>;

