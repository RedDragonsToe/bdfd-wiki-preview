# $suppressEmbeds

Hides or shows link previews (embeds) on an existing message. Leave both IDs empty to change the response instead. Needs the Manage Messages permission for other users' messages

## Syntax
```
$suppressEmbeds[Channel ID;Message ID;(Suppress)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`
- `Message ID` `(Type: Snowflake || Flag: Emptiable)`
- `Suppress` `(Type: Bool || Flag: Vacantable)`: yes hides the embeds, no shows them again. Defaults to yes

## Example
```
$nomention
$suppressEmbeds[$channelID;$messageID;yes]
```
