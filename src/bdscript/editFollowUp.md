# $editFollowUp

Edits a follow-up message sent for the current interaction (the interaction token is valid for 15 minutes)

## Syntax
```
$editFollowUp[Message ID;Content]
```

### Parameters
- `Message ID` `(Type: Snowflake || Flag: Required)`
- `Content` `(Type: String || Flag: Required)`

## Example
```
$nomention
$var[id;$followUp[Test follow-up message;;yes]]
$async[Name]
$replyIn[5s]
$editFollowUp[$var[id];The follow-up message has been updated.]
$endasync
```
