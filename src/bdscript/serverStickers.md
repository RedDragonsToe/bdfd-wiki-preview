# $serverStickers

Returns the IDs of the server's stickers. Leave the guild ID empty to use the current server

## Syntax
```
$serverStickers[Guild ID;(Separator)]
```

### Parameters
- `Guild ID` `(Type: Snowflake || Flag: Emptiable)`
- `Separator` `(Type: String || Flag: Vacantable)`

## Example
```
$nomention
Result: $serverStickers[$guildID;, ]
```
