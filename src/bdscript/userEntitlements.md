# $userEntitlements

Lists the user's active entitlements (up to 100). Property id returns entitlement IDs (for `$consumeEntitlement`), skuID returns the SKU IDs

## Syntax
```
$userEntitlements[User ID;(Separator;Property)]
```

### Parameters
- `User ID` `(Type: Snowflake || Flag: Emptiable)`
- `Separator` `(Type: String || Flag: Vacantable)`
- `Property` `(Type: Enum || Flag: Optional)`: id/skuID

## Example
```
$nomention
Result: $userEntitlements[$authorID;, ;id]
```
