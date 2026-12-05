# $setMemberFlags

Lets a member skip the server's verification requirements, or takes that away. Requires the Manage Server, Manage Roles, or Moderate Members, Kick Members and Ban Members permissions

## Syntax
```
$setMemberFlags[User ID;Bypass verification]
```

### Parameters
- `User ID` `(Type: Snowflake || Flag: Required)`
- `Bypass verification` `(Type: Bool || Flag: Required)`

## Example
```
$nomention
$setMemberFlags[$authorID;yes]
```
