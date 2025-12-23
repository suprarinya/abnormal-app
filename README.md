IMPORTANT!!!
  - No inline JS in HTML (onclick, onblur) — use Angular bindings.
  - No duplicate IDs. In Angular, most IDs are unnecessary. (current file repeats smartInput/savedList many times.) 
  - No copy-paste blocks for each process row/column — use *ngFor with config arrays.
  - All form state lives in Reactive Forms, not in the DOM.
  - Any “template lists” (like RM WHEEL process list) must be in a single source (backend masterdata or a TS constant), not duplicated. (Your current file has multiple process lists and event listeners.) 

How to run server
  - cd /path/to/abnormal-control-app/server
  - npm run dev

How to run client
  - cd /path/to/abnormal-control-app/client
  - ng serve

Folder Structure
  abnormal-control-app/
    client/                 # Angular
      src/
        app/
          core/
            api/            # http services
            models/         # types/interfaces
          pages/
            dashboard/
            register/
            history/
            settings/
          shared/
            components/
              layout/
              register-form/
              process-table/
              edit-table/
          app.routes.ts
    server/                 # Node.js (Express)
      src/
        modules/
          registers/
            registers.routes.ts
            registers.controller.ts
            registers.service.ts
            registers.schema.ts
          masterdata/        # sections/products/process templates
        db/                  # later if you add database
        app.ts
    README.md

Example API
  GET /api/sections → list sections
  GET /api/products?section=RM → products in section
  GET /api/process-templates?product=RM_WHEEL → process rows template (BODY/MIX/MOLD…)
  POST /api/registers → create register
  GET /api/registers → list for history page (filter by date/section/product)
  GET /api/registers/:id → open to view/edit
  DELETE /api/registers/:id and DELETE /api/registers (clear all)

Angular
  Pages
    Dashboard
    Register
    History
    Settings
  Components (shared between the components)
    register-header-form -> date / section / product / registerNo (registerNo should come from backend)
    process-table (render columns) -> FOrmGroup
    edit-table (replace cloneNode(true))
    smart-input (replace id="smartInput")

Data Model
  Register
    id
    date
    section
    product
    registerNo
    processes: ProcessRow[]
    editHistory: EditRow[]
    createdAt, updatedAt

  ProcessRow
    processName (BODY/MIX/…)
    columns: { man, material, machine, method, jigTool, other }
    each column has:
      status: 'NORMAL' | 'ABNORMAL' | '-'
      subProcessName?
      machineNo?
      abnormalType?: ('Safety'|'Quality'|'Other')[]
      abnormalPoint?
      progressResult?
      picSection?