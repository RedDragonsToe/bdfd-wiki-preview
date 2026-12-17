# $getChannelSelectChannelID

Returns the channel ID at the specified index from a channel select interaction. Use inside $onInteraction callback.

## Syntax
```
$getChannelSelectChannelID[Index]
```

### Parameters
- `Index` `(Type: Integer || Flag: Required)`: The index of the selected channel (1-based).

## Example
```
$nomention
Result: $getChannelSelectChannelID[1]
```
