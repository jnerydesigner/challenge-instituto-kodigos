```mermaid
erDiagram
  USERS {
    string id PK
    string name
    string email
    string passwordHash
    datetime createdAt
  }

  CHECKLIST_ITEMS {
    string id PK
    string title
    boolean isActive
  }

  WORK_ORDERS {
    string id PK
    string userId FK
    string description
    string status
    datetime createdAt
    datetime updatedAt
  }

  WORK_ORDER_CHECKLIST {
    string id PK
    string workOrderId FK
    string checklistItemId FK
    boolean checked
  }

  WORK_ORDER_PHOTOS {
    string id PK
    string workOrderId FK
    string url
    datetime createdAt
  }

  USERS ||--o{ WORK_ORDERS : "cria"
  WORK_ORDERS ||--o{ WORK_ORDER_CHECKLIST : "possui"
  CHECKLIST_ITEMS ||--o{ WORK_ORDER_CHECKLIST : "usa"
  WORK_ORDERS ||--o{ WORK_ORDER_PHOTOS : "anexa"



```
