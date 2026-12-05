# $modifyEvent

Edits a scheduled event. Use !unchanged to keep a field; an empty description or image removes it, other empty fields are kept. Status: active starts the event, completed ends it, canceled cancels it. Requires the Manage Events permission

## Syntax
```
$modifyEvent[Event ID;(Name;Start;End;Type;Channel ID/Location;Description;Status;Image URL)]
```

### Parameters
- `Event ID` `(Type: Snowflake || Flag: Required)`
- `Name` `(Type: String || Flag: Vacantable)`
- `Start` `(Type: String || Flag: Vacantable)`
- `End` `(Type: String || Flag: Vacantable)`
- `Type` `(Type: Enum || Flag: Vacantable)`: voice/stage/external
- `Channel ID/Location` `(Type: String || Flag: Vacantable)`
- `Description` `(Type: String || Flag: Vacantable)`
- `Status` `(Type: Enum || Flag: Vacantable)`: active/completed/canceled
- `Image URL` `(Type: URL || Flag: Vacantable)`

## Example
```
$nomention
$modifyEvent[Event ID;Community Meetup;;;voice;Channel ID;Updated event details.;active;https://avatars.githubusercontent.com/u/63750675?s=100]
```
