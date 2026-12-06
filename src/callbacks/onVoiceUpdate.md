# $onVoiceUpdate
<div class="functionTags">
  <span id="CallbackTag">Callback</span>
</div>

*Triggered when someone's mute, deafen, stream or camera changes.*

`$onVoiceUpdate` is a [callback](./introduction.md), so set it as the command trigger, not in the command code. The command runs when this callback is triggered.

## Syntax
```
$onVoiceUpdate
$onVoiceUpdate[(channel ID)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Optional)`: Channel for the response. Without it, the response goes to the channel of the event, if there is one.

## Example
1. Create a command with `$onVoiceUpdate[Channel ID]` as its trigger. Replace `Channel ID` with a valid channel ID. This argument is optional; without it, the response goes to the event channel if there is one.
2. Add this code to the command:
    ```
    $nomention
    A member's voice settings changed.
    ```
3. When the callback runs, the command sends this response:
    ``` discord yaml
    - user_id: 566613317972394004
      username: Wiki Bot
      color: "#748BD4"
      bot: true
      verified: true
      content: |
        A member's voice settings changed.
    ```
