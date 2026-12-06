# $onAuditLog
<div class="functionTags">
  <span id="CallbackTag">Callback</span>
</div>

*Triggered by any action saved in the audit log. The bot needs the View Audit Log permission*

## Syntax
```
$onAuditLog
$onAuditLog[(channel ID);(action)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Optional)`: Channel for the response. Without it, the response goes to the channel of the event, if there is one
- `Action` `(Type: String || Flag: Optional)`: Only run for this action, for example memberKick
