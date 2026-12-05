# $hasEntitlement

Returns true if the user (or the current server, for server subscriptions) owns an active entitlement for the SKU: bought and not expired, deleted or consumed

## Syntax
```
$hasEntitlement[SKU ID;(User ID)]
```

### Parameters
- `SKU ID` `(Type: Snowflake || Flag: Required)`
- `User ID` `(Type: Snowflake || Flag: Vacantable)`

## Example
```
$nomention
Result: $hasEntitlement[SKU ID;$authorID]
```
