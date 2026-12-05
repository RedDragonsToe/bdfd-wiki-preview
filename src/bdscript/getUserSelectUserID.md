# $getUserSelectUserID
<div class="functionTags">
  <span id="ComponentTag">Components v2</span>
</div>

Returns the user ID at the specified index from a user select interaction. Use inside $onInteraction callback.

## Syntax
```
$getUserSelectUserID[Index]
```

### Parameters
- `Index` `(Type: Integer || Flag: Required)`: The index of the selected user (1-based).

## Example
```
$nomention
Result: $getUserSelectUserID[1]
```
