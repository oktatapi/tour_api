# Tour_api

## Tours

| Endpoint | Method | Auth | Description |
| - | - | - | - |
| /tours | GET | no | Get tours |
| /tours | POST | no | Create tour |
| /tours/:id | PUT | no | Update tour |
| /tours/:id | DELETE | no | Delete tour |

### New tour

Endpoint:

* /api/tours

Data:

```json
{
  "title": "Maya Romok és Jaguár-les",
  "location": "Guatemala",
  "difficulty": "Közepes",
  "price": 125
}
```

## Guides

| Endpoint | Method | Auth | Description |
| - | - | - | - |
| /guides | GET | no | Get guides |
| /guides | POST | no | Create guide |
| /guides/:id | PUT | no | Update guide |
| /users/:id | DELETE | no | Delete guide |

### New guide

Endpoint:

* /api/guides

Data:

```json
{
    "name": "Norma Piri",
    "language": "magyar, angol",
    "experience": 3,
    "speciality": "gyógynövények"
}
```
