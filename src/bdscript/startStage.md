# $startStage

Starts a stage in a stage channel. Requires the Manage Channels, Mute Members and Move Members permissions, and Mention Everyone to notify members

## Syntax
```
$startStage[Channel ID;Topic;(Notify)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`
- `Topic` `(Type: String || Flag: Required)`
- `Notify` `(Type: Bool || Flag: Vacantable)`: Sends a start notification to the server's members

## Example
```
$nomention
$startStage[Channel ID;Community Q&A;yes]
```
