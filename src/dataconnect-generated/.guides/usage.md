# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.





## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { createEquipment, listMaintenanceTasksForEquipment, updateMaintenanceTaskStatus, listEquipments } from '@dataconnect/generated';


// Operation CreateEquipment:  For variables, look at type CreateEquipmentVars in ../index.d.ts
const { data } = await CreateEquipment(dataConnect, createEquipmentVars);

// Operation ListMaintenanceTasksForEquipment:  For variables, look at type ListMaintenanceTasksForEquipmentVars in ../index.d.ts
const { data } = await ListMaintenanceTasksForEquipment(dataConnect, listMaintenanceTasksForEquipmentVars);

// Operation UpdateMaintenanceTaskStatus:  For variables, look at type UpdateMaintenanceTaskStatusVars in ../index.d.ts
const { data } = await UpdateMaintenanceTaskStatus(dataConnect, updateMaintenanceTaskStatusVars);

// Operation ListEquipments: 
const { data } = await ListEquipments(dataConnect);


```