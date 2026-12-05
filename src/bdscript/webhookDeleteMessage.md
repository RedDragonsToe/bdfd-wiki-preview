# $webhookDeleteMessage

Deletes a message the webhook sent

## Syntax
```
$webhookDeleteMessage[Webhook url;Message ID;(Thread ID)]
```

### Parameters
- `Webhook url` `(Type: URL || Flag: Required)`
- `Message ID` `(Type: Snowflake || Flag: Required)`
- `Thread ID` `(Type: Snowflake || Flag: Vacantable)`: Required when the message is in a thread or forum post

## Example
```
$nomention
$var[webhook_url;$webhookCreate[$channelID;BDFD Test Webhook;value]]
$var[webhook_message_id;$webhookSend[$var[webhook_url];Message to delete;;;;;;;;;;;;;;yes]]
$webhookDeleteMessage[$var[webhook_url];$var[webhook_message_id];]
```
