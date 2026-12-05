# $addSelectDefaultValue

Pre-selects a user, role or channel in a user, role, mentionable or channel select menu. Components v2 feature.

## Syntax
```
$addSelectDefaultValue[Select Menu ID;ID;(Type)]
```

### Parameters
- `Select Menu ID` `(Type: String || Flag: Required)`: ID of a user, role, mentionable or channel select menu.
- `ID` `(Type: Snowflake || Flag: Required)`: ID of the user, role or channel to pre-select.
- `Type` `(Type: Enum || Flag: Vacantable)`: `user` or `role`, needed for mentionable select menus. Other select menus know their type.

## Example
```
$nomention
$addActionRow[actionRowID]
$addUserSelect[userSelectID;Select a user;1;1;no;actionRowID]
$addSelectDefaultValue[userSelectID;userID;user]
```
