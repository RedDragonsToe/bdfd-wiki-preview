# $onThreadUpdate
<div class="functionTags">
  <span id="CallbackTag">Callback</span>
</div>

*Triggered when a thread is renamed, locked, archived or tagged*

## Syntax
```
$onThreadUpdate
$onThreadUpdate[(channel ID)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Optional)`: Channel for the response. Without it, the response goes to the channel of the event, if there is one
