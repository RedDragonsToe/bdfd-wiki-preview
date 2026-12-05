# $webhookEditMessage

Edits the content of a message the webhook sent

## Syntax
```
$webhookEditMessage[Webhook url;Message ID;Content;(Thread ID)]
```

### Parameters
- `Webhook url` `(Type: URL || Flag: Required)`
- `Message ID` `(Type: Snowflake || Flag: Required)`
- `Content` `(Type: String || Flag: Emptiable)`
- `Thread ID` `(Type: Snowflake || Flag: Vacantable)`: Required when the message is in a thread or forum post

## Example
```
$nomention
$var[webhook_url;$webhookCreate[$channelID;BDFD Test Webhook;value]]
$var[webhook_message_id;$webhookSend[$var[webhook_url];Original webhook message;;;;;;;;;;;;;;yes]]
$webhookEditMessage[$var[webhook_url];$var[webhook_message_id];Edited webhook message;]
```
