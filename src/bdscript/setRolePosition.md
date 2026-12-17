# $setRolePosition

Moves a role to the given position, counted from the top like $rolePosition (1 is the highest role). Requires the Manage Roles permission, and the bot can only move roles below its highest role

## Syntax
```
$setRolePosition[Role ID;Position]
```

### Parameters
- `Role ID` `(Type: Snowflake || Flag: Required)`
- `Position` `(Type: Integer || Flag: Required)`

## Example
```
$nomention
$setRolePosition[Role ID;1]
```
