# $onEventDelete
<div class="functionTags">
  <span id="CallbackTag">Callback</span>
</div>

*Triggered when a scheduled event is deleted*

## Syntax
```
$onEventDelete
$onEventDelete[(channel ID)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Optional)`: Channel for the response. Without it, the response goes to the channel of the event, if there is one
