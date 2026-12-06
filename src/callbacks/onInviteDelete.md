# $onInviteDelete
<div class="functionTags">
  <span id="CallbackTag">Callback</span>
</div>

*Triggered when an invite is deleted. The bot needs the Manage Channels permission*

## Syntax
```
$onInviteDelete
$onInviteDelete[(channel ID)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Optional)`: Channel for the response. Without it, the response goes to the channel of the event, if there is one
