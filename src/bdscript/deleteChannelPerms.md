# $deleteChannelPerms

Removes the permission overwrite of a user or role from a channel entirely, so it falls back to the category and role permissions. Requires the Manage Roles permission

## Syntax
```
$deleteChannelPerms[Channel ID;User/Role ID]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`
- `User/Role ID` `(Type: Snowflake || Flag: Required)`

## Example
```
$nomention
$deleteChannelPerms[$channelID;$authorID]
```
