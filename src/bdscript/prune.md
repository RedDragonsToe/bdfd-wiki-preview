# $prune

Kicks members inactive for the given number of days (1-30) who have no roles, or only the given roles. Returns how many were kicked, or nothing in servers with 1000 or more members, where Discord doesn't count them. Requires the Kick Members and Manage Server permissions

## Syntax
```
$prune[Days;(Role ID;...)]
```

### Parameters
- `Days` `(Type: Integer || Flag: Required)`: Members inactive for this many days (1-30)
- `Role ID` `(Type: Snowflake || Flag: Optional)`: Also count members who have only these roles. By default members with any role are kept

## Example
```
$nomention
Result: $prune[1;Role ID]
```
