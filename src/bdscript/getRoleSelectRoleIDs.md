# $getRoleSelectRoleIDs
<div class="functionTags">
  <span id="ComponentTag">Components v2</span>
</div>

Returns all selected role IDs from a role select interaction, joined by a separator. Use inside $onInteraction callback.

## Syntax
```
$getRoleSelectRoleIDs[Separator;(Limit)]
```

### Parameters
- `Separator` `(Type: String || Flag: Emptiable)`: The separator to use between role IDs.
- `Limit` `(Type: Integer || Flag: Vacantable)`: Maximum number of role IDs to return (0 for all).

## Example
```
$nomention
Result: $getRoleSelectRoleIDs[, ;1]
```
