# $onBotLeave
<div class="functionTags">
  <span id="CallbackTag">Callback</span>
</div>

*Triggered when the bot leaves or is removed from a server. Needs a channel in another server for the response.*

`$onBotLeave` is a [callback](./introduction.md), so set it as the command trigger, not in the command code. The command runs when this callback is triggered.

## Syntax
```
$onBotLeave
$onBotLeave[(channel ID)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Optional)`: Channel for the response. It must be in a different server because the bot has left the server that triggered this callback.

## Example
1. Create a command with `$onBotLeave[Channel ID]` as its trigger. Set `Channel ID` to a channel in a different server; the bot needs that channel to send the response after leaving.
2. Add this code to the command:
    ```
    $nomention
    The bot left or was removed from a server.
    ```
3. When the callback runs, the command sends this response:
    ``` discord yaml
    - user_id: 566613317972394004
      username: Wiki Bot
      color: "#748BD4"
      bot: true
      verified: true
      content: |
        The bot left or was removed from a server.
    ```
