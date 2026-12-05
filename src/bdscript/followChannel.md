# $followChannel

Follows an announcement channel, so its published messages are also posted in the target channel. Leave the target empty to use the current channel. Requires the Manage Webhooks permission in the target channel

## Syntax
```
$followChannel[Announcement channel ID;Target channel ID;(Return webhook ID)]
```

### Parameters
- `Announcement channel ID` `(Type: Snowflake || Flag: Required)`
- `Target channel ID` `(Type: Snowflake || Flag: Emptiable)`
- `Return webhook ID` `(Type: Bool || Flag: Optional)`

## Example
```
$nomention
$followChannel[Announcement Channel ID;Target Channel ID;yes]
```
