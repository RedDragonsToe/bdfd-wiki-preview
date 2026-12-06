# $onAuditLog
<div class="functionTags">
  <span id="CallbackTag">Callback</span>
</div>

*Triggered by any action saved in the audit log. The bot needs the View Audit Log permission.*

`$onAuditLog` is a [callback](./introduction.md), so set it as the command trigger, not in the command code. The command runs when this callback is triggered.

## Syntax
```
$onAuditLog
$onAuditLog[(channel ID);(action)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Optional)`: Channel for the response. Without it, the response goes to the channel of the event, if there is one.
- `Action` `(Type: String || Flag: Optional)`: Only run for this action, for example memberKick.

## Example
1. Create a command with `$onAuditLog[Channel ID;memberKick]` as its trigger. Replace `Channel ID` with a valid channel ID. This argument is optional; without it, the response goes to the event channel if there is one. This example filters for the `memberKick` action.
2. Add this code to the command:
    ```
    $nomention
    An audit log action was recorded.
    ```
3. When the callback runs, the command sends this response:
    ``` discord yaml
    - user_id: 566613317972394004
      username: Wiki Bot
      color: "#748BD4"
      bot: true
      verified: true
      content: |
        An audit log action was recorded.
    ```
