# $stageTopic

Returns the topic of the stage running in a stage channel, or changes it when a topic is given. Changing it requires the Manage Channels, Mute Members and Move Members permissions

## Syntax
```
$stageTopic[Channel ID;(Topic)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`
- `Topic` `(Type: String || Flag: Vacantable)`

## Example
```
$nomention
Result: $stageTopic[Channel ID;Community Q&A]
```
