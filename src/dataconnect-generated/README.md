# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*ListMaintenanceTasksForEquipment*](#listmaintenancetasksforequipment)
  - [*ListEquipments*](#listequipments)
- [**Mutations**](#mutations)
  - [*CreateEquipment*](#createequipment)
  - [*UpdateMaintenanceTaskStatus*](#updatemaintenancetaskstatus)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## ListMaintenanceTasksForEquipment
You can execute the `ListMaintenanceTasksForEquipment` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listMaintenanceTasksForEquipment(vars: ListMaintenanceTasksForEquipmentVariables): QueryPromise<ListMaintenanceTasksForEquipmentData, ListMaintenanceTasksForEquipmentVariables>;

interface ListMaintenanceTasksForEquipmentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListMaintenanceTasksForEquipmentVariables): QueryRef<ListMaintenanceTasksForEquipmentData, ListMaintenanceTasksForEquipmentVariables>;
}
export const listMaintenanceTasksForEquipmentRef: ListMaintenanceTasksForEquipmentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listMaintenanceTasksForEquipment(dc: DataConnect, vars: ListMaintenanceTasksForEquipmentVariables): QueryPromise<ListMaintenanceTasksForEquipmentData, ListMaintenanceTasksForEquipmentVariables>;

interface ListMaintenanceTasksForEquipmentRef {
  ...
  (dc: DataConnect, vars: ListMaintenanceTasksForEquipmentVariables): QueryRef<ListMaintenanceTasksForEquipmentData, ListMaintenanceTasksForEquipmentVariables>;
}
export const listMaintenanceTasksForEquipmentRef: ListMaintenanceTasksForEquipmentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listMaintenanceTasksForEquipmentRef:
```typescript
const name = listMaintenanceTasksForEquipmentRef.operationName;
console.log(name);
```

### Variables
The `ListMaintenanceTasksForEquipment` query requires an argument of type `ListMaintenanceTasksForEquipmentVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListMaintenanceTasksForEquipmentVariables {
  equipmentId: UUIDString;
}
```
### Return Type
Recall that executing the `ListMaintenanceTasksForEquipment` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListMaintenanceTasksForEquipmentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `ListMaintenanceTasksForEquipment`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listMaintenanceTasksForEquipment, ListMaintenanceTasksForEquipmentVariables } from '@dataconnect/generated';

// The `ListMaintenanceTasksForEquipment` query requires an argument of type `ListMaintenanceTasksForEquipmentVariables`:
const listMaintenanceTasksForEquipmentVars: ListMaintenanceTasksForEquipmentVariables = {
  equipmentId: ..., 
};

// Call the `listMaintenanceTasksForEquipment()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listMaintenanceTasksForEquipment(listMaintenanceTasksForEquipmentVars);
// Variables can be defined inline as well.
const { data } = await listMaintenanceTasksForEquipment({ equipmentId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listMaintenanceTasksForEquipment(dataConnect, listMaintenanceTasksForEquipmentVars);

console.log(data.maintenanceTasks);

// Or, you can use the `Promise` API.
listMaintenanceTasksForEquipment(listMaintenanceTasksForEquipmentVars).then((response) => {
  const data = response.data;
  console.log(data.maintenanceTasks);
});
```

### Using `ListMaintenanceTasksForEquipment`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listMaintenanceTasksForEquipmentRef, ListMaintenanceTasksForEquipmentVariables } from '@dataconnect/generated';

// The `ListMaintenanceTasksForEquipment` query requires an argument of type `ListMaintenanceTasksForEquipmentVariables`:
const listMaintenanceTasksForEquipmentVars: ListMaintenanceTasksForEquipmentVariables = {
  equipmentId: ..., 
};

// Call the `listMaintenanceTasksForEquipmentRef()` function to get a reference to the query.
const ref = listMaintenanceTasksForEquipmentRef(listMaintenanceTasksForEquipmentVars);
// Variables can be defined inline as well.
const ref = listMaintenanceTasksForEquipmentRef({ equipmentId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listMaintenanceTasksForEquipmentRef(dataConnect, listMaintenanceTasksForEquipmentVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.maintenanceTasks);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.maintenanceTasks);
});
```

## ListEquipments
You can execute the `ListEquipments` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listEquipments(): QueryPromise<ListEquipmentsData, undefined>;

interface ListEquipmentsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListEquipmentsData, undefined>;
}
export const listEquipmentsRef: ListEquipmentsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listEquipments(dc: DataConnect): QueryPromise<ListEquipmentsData, undefined>;

interface ListEquipmentsRef {
  ...
  (dc: DataConnect): QueryRef<ListEquipmentsData, undefined>;
}
export const listEquipmentsRef: ListEquipmentsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listEquipmentsRef:
```typescript
const name = listEquipmentsRef.operationName;
console.log(name);
```

### Variables
The `ListEquipments` query has no variables.
### Return Type
Recall that executing the `ListEquipments` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListEquipmentsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListEquipmentsData {
  equipments: ({
    id: UUIDString;
    name: string;
    location: string;
    serialNumber: string;
    status: string;
  } & Equipment_Key)[];
}
```
### Using `ListEquipments`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listEquipments } from '@dataconnect/generated';


// Call the `listEquipments()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listEquipments();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listEquipments(dataConnect);

console.log(data.equipments);

// Or, you can use the `Promise` API.
listEquipments().then((response) => {
  const data = response.data;
  console.log(data.equipments);
});
```

### Using `ListEquipments`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listEquipmentsRef } from '@dataconnect/generated';


// Call the `listEquipmentsRef()` function to get a reference to the query.
const ref = listEquipmentsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listEquipmentsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.equipments);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.equipments);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateEquipment
You can execute the `CreateEquipment` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createEquipment(vars: CreateEquipmentVariables): MutationPromise<CreateEquipmentData, CreateEquipmentVariables>;

interface CreateEquipmentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateEquipmentVariables): MutationRef<CreateEquipmentData, CreateEquipmentVariables>;
}
export const createEquipmentRef: CreateEquipmentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createEquipment(dc: DataConnect, vars: CreateEquipmentVariables): MutationPromise<CreateEquipmentData, CreateEquipmentVariables>;

interface CreateEquipmentRef {
  ...
  (dc: DataConnect, vars: CreateEquipmentVariables): MutationRef<CreateEquipmentData, CreateEquipmentVariables>;
}
export const createEquipmentRef: CreateEquipmentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createEquipmentRef:
```typescript
const name = createEquipmentRef.operationName;
console.log(name);
```

### Variables
The `CreateEquipment` mutation requires an argument of type `CreateEquipmentVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateEquipmentVariables {
  name: string;
  location: string;
  serialNumber: string;
  status: string;
}
```
### Return Type
Recall that executing the `CreateEquipment` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateEquipmentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateEquipmentData {
  equipment_insert: Equipment_Key;
}
```
### Using `CreateEquipment`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createEquipment, CreateEquipmentVariables } from '@dataconnect/generated';

// The `CreateEquipment` mutation requires an argument of type `CreateEquipmentVariables`:
const createEquipmentVars: CreateEquipmentVariables = {
  name: ..., 
  location: ..., 
  serialNumber: ..., 
  status: ..., 
};

// Call the `createEquipment()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createEquipment(createEquipmentVars);
// Variables can be defined inline as well.
const { data } = await createEquipment({ name: ..., location: ..., serialNumber: ..., status: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createEquipment(dataConnect, createEquipmentVars);

console.log(data.equipment_insert);

// Or, you can use the `Promise` API.
createEquipment(createEquipmentVars).then((response) => {
  const data = response.data;
  console.log(data.equipment_insert);
});
```

### Using `CreateEquipment`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createEquipmentRef, CreateEquipmentVariables } from '@dataconnect/generated';

// The `CreateEquipment` mutation requires an argument of type `CreateEquipmentVariables`:
const createEquipmentVars: CreateEquipmentVariables = {
  name: ..., 
  location: ..., 
  serialNumber: ..., 
  status: ..., 
};

// Call the `createEquipmentRef()` function to get a reference to the mutation.
const ref = createEquipmentRef(createEquipmentVars);
// Variables can be defined inline as well.
const ref = createEquipmentRef({ name: ..., location: ..., serialNumber: ..., status: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createEquipmentRef(dataConnect, createEquipmentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.equipment_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.equipment_insert);
});
```

## UpdateMaintenanceTaskStatus
You can execute the `UpdateMaintenanceTaskStatus` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateMaintenanceTaskStatus(vars: UpdateMaintenanceTaskStatusVariables): MutationPromise<UpdateMaintenanceTaskStatusData, UpdateMaintenanceTaskStatusVariables>;

interface UpdateMaintenanceTaskStatusRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateMaintenanceTaskStatusVariables): MutationRef<UpdateMaintenanceTaskStatusData, UpdateMaintenanceTaskStatusVariables>;
}
export const updateMaintenanceTaskStatusRef: UpdateMaintenanceTaskStatusRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateMaintenanceTaskStatus(dc: DataConnect, vars: UpdateMaintenanceTaskStatusVariables): MutationPromise<UpdateMaintenanceTaskStatusData, UpdateMaintenanceTaskStatusVariables>;

interface UpdateMaintenanceTaskStatusRef {
  ...
  (dc: DataConnect, vars: UpdateMaintenanceTaskStatusVariables): MutationRef<UpdateMaintenanceTaskStatusData, UpdateMaintenanceTaskStatusVariables>;
}
export const updateMaintenanceTaskStatusRef: UpdateMaintenanceTaskStatusRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateMaintenanceTaskStatusRef:
```typescript
const name = updateMaintenanceTaskStatusRef.operationName;
console.log(name);
```

### Variables
The `UpdateMaintenanceTaskStatus` mutation requires an argument of type `UpdateMaintenanceTaskStatusVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateMaintenanceTaskStatusVariables {
  id: UUIDString;
  status: string;
}
```
### Return Type
Recall that executing the `UpdateMaintenanceTaskStatus` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateMaintenanceTaskStatusData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateMaintenanceTaskStatusData {
  maintenanceTask_update?: MaintenanceTask_Key | null;
}
```
### Using `UpdateMaintenanceTaskStatus`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateMaintenanceTaskStatus, UpdateMaintenanceTaskStatusVariables } from '@dataconnect/generated';

// The `UpdateMaintenanceTaskStatus` mutation requires an argument of type `UpdateMaintenanceTaskStatusVariables`:
const updateMaintenanceTaskStatusVars: UpdateMaintenanceTaskStatusVariables = {
  id: ..., 
  status: ..., 
};

// Call the `updateMaintenanceTaskStatus()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateMaintenanceTaskStatus(updateMaintenanceTaskStatusVars);
// Variables can be defined inline as well.
const { data } = await updateMaintenanceTaskStatus({ id: ..., status: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateMaintenanceTaskStatus(dataConnect, updateMaintenanceTaskStatusVars);

console.log(data.maintenanceTask_update);

// Or, you can use the `Promise` API.
updateMaintenanceTaskStatus(updateMaintenanceTaskStatusVars).then((response) => {
  const data = response.data;
  console.log(data.maintenanceTask_update);
});
```

### Using `UpdateMaintenanceTaskStatus`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateMaintenanceTaskStatusRef, UpdateMaintenanceTaskStatusVariables } from '@dataconnect/generated';

// The `UpdateMaintenanceTaskStatus` mutation requires an argument of type `UpdateMaintenanceTaskStatusVariables`:
const updateMaintenanceTaskStatusVars: UpdateMaintenanceTaskStatusVariables = {
  id: ..., 
  status: ..., 
};

// Call the `updateMaintenanceTaskStatusRef()` function to get a reference to the mutation.
const ref = updateMaintenanceTaskStatusRef(updateMaintenanceTaskStatusVars);
// Variables can be defined inline as well.
const ref = updateMaintenanceTaskStatusRef({ id: ..., status: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateMaintenanceTaskStatusRef(dataConnect, updateMaintenanceTaskStatusVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.maintenanceTask_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.maintenanceTask_update);
});
```

