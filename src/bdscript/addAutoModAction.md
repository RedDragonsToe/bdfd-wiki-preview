# $addAutoModAction

Adds an action to the AutoMod rule being built. block blocks the message (optional custom message up to 150 characters), alert posts an alert in the channel, timeout times the member out (keyword and mentionSpam rules, up to 28 days), blockInteraction stops the member from interacting until they change their profile (memberProfile rules)

## Syntax
```
$addAutoModAction[Type;(Channel ID;Timeout;Custom message)]
```

### Parameters
- `Type` `(Type: Enum || Flag: Required)`: block/alert/timeout/blockInteraction
- `Channel ID` `(Type: Snowflake || Flag: Vacantable)`: The alert channel (alert only)
- `Timeout` `(Type: Duration || Flag: Vacantable)`: Timeout duration (timeout only), for example 10m
- `Custom message` `(Type: String || Flag: Vacantable)`: Shown to the member when their message is blocked (block only)

## Example
```
$nomention
$newAutoModRule[Regla de prueba;keyword]
$addAutoModKeyword[keyword;palabraprueba]
$addAutoModAction[Block;;;Your message was flagged by AutoMod.]
$createAutoModRule[yes]
```
