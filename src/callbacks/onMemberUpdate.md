# $onMemberUpdate
<div class="functionTags">
  <span id="CallbackTag">Callback</span>
</div>

*Triggered when a member changes, for example their roles, nickname or timeout*

## Syntax
```
$onMemberUpdate
$onMemberUpdate[(channel ID)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Optional)`: Channel for the response. Without it, the response goes to the channel of the event, if there is one
