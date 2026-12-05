# $webhookModify

Changes a webhook's name, avatar or channel. Leave a field empty to keep it. Moving the webhook to another channel needs the Manage Webhooks permission

## Syntax
```
$webhookModify[Webhook url;Name;(Avatar URL;Channel ID)]
```

### Parameters
- `Webhook url` `(Type: URL || Flag: Required)`
- `Name` `(Type: String || Flag: Emptiable)`: 1-80 characters
- `Avatar URL` `(Type: URL || Flag: Vacantable)`: PNG, JPEG, GIF or WebP image, at most 8 MB
- `Channel ID` `(Type: Snowflake || Flag: Vacantable)`: Channel of the same server to move the webhook to

## Example
```
$nomention
$var[webhook_url;$webhookCreate[$channelID;BDFD Test Webhook;value]]
$webhookModify[$var[webhook_url];BDFD Notifications;https://cdn.discordapp.com/embed/avatars/0.png;$channelID]
```
