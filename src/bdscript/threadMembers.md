# $threadMembers

Returns the IDs of a thread's members, joined with the separator (default ", "). Leave the thread ID empty to use the current thread. Limit defaults to 100, at most 1000

## Syntax
```
$threadMembers[Thread ID;(Separator;Limit)]
```

### Parameters
- `Thread ID` `(Type: Snowflake || Flag: Emptiable)`
- `Separator` `(Type: String || Flag: Optional)`
- `Limit` `(Type: Integer || Flag: Vacantable)`

## Example
```
$nomention
Result: $threadMembers[$channelID;, ;1]
```
