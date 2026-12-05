# $channelPerms

Returns the permissions a role or member has in the channel, after the channel's permission overwrites. Leave the role/user ID empty to use @everyone

## Syntax
```
$channelPerms[Channel ID;(Role/User ID;Separator)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Required)`
- `Role/User ID` `(Type: Snowflake || Flag: Vacantable)`
- `Separator` `(Type: String || Flag: Vacantable)`

## Example
```
$nomention
Result: $channelPerms[$channelID;$authorID;, ]
```
