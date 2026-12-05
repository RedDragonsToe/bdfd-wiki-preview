# $setBotStatus

Changes the bot's status and activity on every shard, at most once every 12 seconds. Doesn't work while a rotating status is set in the app's status settings. The status lasts until the bot restarts or reconnects. Activity types: playing/streaming/listening/watching/competing/custom

## Syntax
```
$setBotStatus[Status;(Activity type;Text;URL)]
```

### Parameters
- `Status` `(Type: Enum || Flag: Required)`: online/idle/dnd/invisible
- `Activity type` `(Type: Enum || Flag: Vacantable)`: playing/streaming/listening/watching/competing/custom
- `Text` `(Type: String || Flag: Vacantable)`
- `URL` `(Type: String || Flag: Vacantable)`: Twitch or YouTube URL (streaming only)

## Example
```
$nomention
$setBotStatus[online;streaming;BDFD test stream;Streaming Activity URL]
```
