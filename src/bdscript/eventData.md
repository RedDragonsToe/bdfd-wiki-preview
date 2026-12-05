# $eventData

Returns data of a scheduled event in this server. Times are unix timestamps in seconds. status: scheduled/active/completed/canceled. type: voice/stage/external

## Syntax
```
$eventData[Event ID;Property]
```

### Parameters
- `Event ID` `(Type: Snowflake || Flag: Required)`
- `Property` `(Type: Enum || Flag: Required)`: name/description/startTime/endTime/status/type/channelID/location/creatorID/userCount/image/url

## Example
```
$nomention
Result: $eventData[Event ID;userCount]
```
