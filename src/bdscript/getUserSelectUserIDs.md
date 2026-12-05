# $getUserSelectUserIDs
<div class="functionTags">
  <span id="ComponentTag">Components v2</span>
</div>

Returns all selected user IDs from a user select interaction, joined by a separator. Use inside $onInteraction callback.

## Syntax
```
$getUserSelectUserIDs[Separator;(Limit)]
```

### Parameters
- `Separator` `(Type: String || Flag: Emptiable)`: The separator to use between user IDs.
- `Limit` `(Type: Integer || Flag: Vacantable)`: Maximum number of user IDs to return (0 for all).

## Example
```
$nomention
Result: $getUserSelectUserIDs[, ;1]
```
