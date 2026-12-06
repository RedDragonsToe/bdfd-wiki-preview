# $onBotLeave
<div class="functionTags">
  <span id="CallbackTag">Callback</span>
</div>

*Triggered when the bot leaves or is removed from a server. Needs a channel in another server for the response*

## Syntax
```
$onBotLeave
$onBotLeave[(channel ID)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Optional)`: Channel for the response. Without it, the response goes to the channel of the event, if there is one
