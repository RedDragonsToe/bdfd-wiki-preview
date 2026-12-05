# $modifyEmoji

Renames a custom emoji of the current server and/or limits it to the given roles. Leave the new name empty to keep it. Without role IDs the role list is kept; use `none` as the only role to let everyone use the emoji. Requires the Manage Expressions permission

## Syntax
```
$modifyEmoji[Emoji ID/Name;New name;(Role ID;...)]
```

### Parameters
- `Emoji ID/Name` `(Type: String || Flag: Required)`
- `New name` `(Type: String || Flag: Emptiable)`: 2-32 characters: letters, digits and underscores
- `Role ID` `(Type: String || Flag: Optional)`: Role allowed to use the emoji, or `none`

## Example
```
$nomention
$modifyEmoji[BDFDTestEmoji;BDFDUpdatedEmoji;Role ID]
```
