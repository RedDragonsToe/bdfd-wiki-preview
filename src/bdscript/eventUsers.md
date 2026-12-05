# $eventUsers

Lists the IDs of users interested in a scheduled event (up to 100)

## Syntax
```
$eventUsers[Event ID;(Separator;Limit)]
```

### Parameters
- `Event ID` `(Type: Snowflake || Flag: Required)`
- `Separator` `(Type: String || Flag: Vacantable)`
- `Limit` `(Type: Integer || Flag: Vacantable)`

## Example
```
$nomention
$eventUsers[Event ID;, ;1]
```
