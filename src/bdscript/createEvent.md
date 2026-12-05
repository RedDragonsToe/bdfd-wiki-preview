# $createEvent

Creates a scheduled event. Times are unix timestamps in seconds or RFC3339 dates. Voice and stage events take a channel ID, external events take a location and need an end time. Requires the Manage Events permission

## Syntax
```
$createEvent[Name;Start;End;Type;Channel ID/Location;(Description;Image URL;Return ID)]
```

### Parameters
- `Name` `(Type: String || Flag: Required)`
- `Start` `(Type: String || Flag: Required)`
- `End` `(Type: String || Flag: Emptiable)`
- `Type` `(Type: Enum || Flag: Required)`: voice/stage/external
- `Channel ID/Location` `(Type: String || Flag: Required)`
- `Description` `(Type: String || Flag: Vacantable)`
- `Image URL` `(Type: URL || Flag: Vacantable)`
- `Return ID` `(Type: Bool || Flag: Vacantable)`

## Example
```
$nomention
$createEvent[Community Meetup;1798761600;1801267200;voice;Channel ID;Join us for the weekly community meetup.;https://avatars.githubusercontent.com/u/63750675?s=100;yes]
```
