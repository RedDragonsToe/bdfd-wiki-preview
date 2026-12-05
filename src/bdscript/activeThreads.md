# $activeThreads

Returns the IDs of the active threads and forum posts the bot can see, joined with the separator (default ", "). Give a channel ID to only list threads in that channel or forum; leave it empty to list the whole server's

## Syntax
```
$activeThreads[Channel ID;(Separator)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`
- `Separator` `(Type: String || Flag: Optional)`

## Example
```
$nomention
Result: $activeThreads[Thread/Forum channel ID;, ]
```
