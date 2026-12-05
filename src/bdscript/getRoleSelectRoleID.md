# $getRoleSelectRoleID
<div class="functionTags">
  <span id="ComponentTag">Components v2</span>
</div>

Returns the role ID at the specified index from a role select interaction. Use inside $onInteraction callback.

## Syntax
```
$getRoleSelectRoleID[Index]
```

### Parameters
- `Index` `(Type: Integer || Flag: Required)`: The index of the selected role (1-based).

## Example
```
$nomention
Result: $getRoleSelectRoleID[1]
```
