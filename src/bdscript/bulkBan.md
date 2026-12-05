# $bulkBan

Bans up to 200 users at once and returns how many were banned. Requires the Ban Members and Manage Server permissions

## Syntax
```
$bulkBan[Reason;Delete messages;User ID;...]
```

### Parameters
- `Reason` `(Type: String || Flag: Emptiable)`
- `Delete messages` `(Type: Duration || Flag: Emptiable)`: How much of each user's recent message history to delete, up to 7d (e.g. 1h, 2d; plain numbers are seconds). Empty deletes nothing
- `User ID` `(Type: Snowflake || Flag: Required)`

## Example
```
$nomention
Result: $bulkBan[Repeated violations of server rules;1m;$authorID]
```
