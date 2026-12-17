# $getChannelSelectChannelIDs

Returns all selected channel IDs from a channel select interaction, joined by a separator. Use inside $onInteraction callback.

## Syntax
```
$getChannelSelectChannelIDs[Separator;(Limit)]
```

### Parameters
- `Separator` `(Type: String || Flag: Emptiable)`: The separator to use between channel IDs.
- `Limit` `(Type: Integer || Flag: Vacantable)`: Maximum number of channel IDs to return (0 for all).

## Example
```
$nomention
Result: $getChannelSelectChannelIDs[, ;1]
```
