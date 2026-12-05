# $searchMessages

Searches this server's messages and returns the IDs of the matches, newest first (up to 25). Needs the Read Message History permission and the Message Content intent

## Syntax
```
$searchMessages[Query;(Channel ID;Author ID;Limit;Separator)]
```

### Parameters
- `Query` `(Type: String || Flag: Emptiable)`
- `Channel ID` `(Type: Snowflake || Flag: Vacantable)`
- `Author ID` `(Type: Snowflake || Flag: Vacantable)`
- `Limit` `(Type: Integer || Flag: Vacantable)`: 1-25, defaults to 25
- `Separator` `(Type: String || Flag: Vacantable)`

## Example
```
$nomention
Result: $searchMessages[help;$channelID;$authorID;1;, ]
```
