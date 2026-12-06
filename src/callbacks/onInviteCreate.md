# $onInviteCreate
<div class="functionTags">
  <span id="CallbackTag">Callback</span>
</div>

*Triggered when an invite is created. The bot needs the Manage Channels permission.*

`$onInviteCreate` is a [callback](./introduction.md), so set it as the command trigger, not in the command code. The command runs when this callback is triggered.

## Syntax
```
$onInviteCreate
$onInviteCreate[(channel ID)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Optional)`: Channel for the response. Without it, the response goes to the channel of the event, if there is one.

## Example
1. Create a command with `$onInviteCreate[Channel ID]` as its trigger. Replace `Channel ID` with a valid channel ID. This argument is optional; without it, the response goes to the event channel if there is one.
2. Add this code to the command:
    ```
    $nomention
    An invite was created.
    ```
3. When the callback runs, the command sends this response:
    ``` discord yaml
    - user_id: 566613317972394004
      username: Wiki Bot
      color: "#748BD4"
      bot: true
      verified: true
      content: |
        An invite was created.
    ```
