# $archivedThreads

Returns the IDs of a channel's archived threads, newest first, joined with the separator (default ", "). Listing private threads requires the Manage Threads permission. Limit defaults to 50, at most 100

## Syntax
```
$archivedThreads[Channel ID;(Public/Private;Limit;Separator)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`
- `Public/Private` `(Type: Enum || Flag: Vacantable)`: public/private
- `Limit` `(Type: Integer || Flag: Vacantable)`
- `Separator` `(Type: String || Flag: Optional)`

## Example
```
$nomention
Result: $archivedThreads[Forum Channel ID;public;2;, ]
```
