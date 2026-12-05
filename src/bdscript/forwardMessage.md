# $forwardMessage

Forwards a message to another channel. Returns the ID of the forwarded message if <Return ID> is yes

## Syntax
```
$forwardMessage[Source channel ID;Message ID;(Target channel ID;Return ID)]
```

### Parameters
- `Source channel ID` `(Type: Snowflake || Flag: Required)`
- `Message ID` `(Type: Snowflake || Flag: Required)`
- `Target channel ID` `(Type: Snowflake || Flag: Vacantable)`: Defaults to the current channel
- `Return ID` `(Type: Bool || Flag: Optional)`

## Example
```
$nomention
Result: $forwardMessage[Channel ID #1;$messageID;Channel ID #2;yes]
```
