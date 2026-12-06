# $reaction
<div class="functionTags">
  <span id="PremiumTag">Premium</span>
  <span id="CallbackTag">Callback</span>
</div>

This is a [callback](./introduction.md). It gets triggered whenever an awaited reaction occurs. The `Name` parameter must match the command name used in [`$awaitReactions[]`](../premium/awaitReactions.md).

## Syntax
```
$reaction[Name]
```

### Parameters
- `Name` `(Type: String || Flag: Required)`: The value used in "Command name" parameter of [`$awaitReactions[]`](../premium/awaitReactions.md).

## Example
1. In a command, send a message and await a reaction:
    ```
    $nomention
    Click
    $awaitReactions[click;✅]
    $addReactions[✅]
    ```
2. Create another command with `$reaction[click]` as its trigger.
3. Add this code to the callback command:
    ```
    $nomention
    $sendMessage[$username clicked on the reaction]
    ```

``` discord yaml
- user_id: 729343563401265193
  username: Nicky
  color: "#EE7908"
  content: |
    !example

- user_id: 566613317972394004
  username: Wiki Bot
  color: "#748BD4"
  bot: true
  verified: true
  content: |
    Click
  reactions:
    - emoji: https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Twemoji12_2705.svg/640px-Twemoji12_2705.svg.png
      name: ":white_check_mark:"
      count: 1
      reacted: true

- user_id: 566613317972394004
  username: Wiki Bot
  color: "#748BD4"
  bot: true
  verified: true
  content: |
    Nicky clicked on the reaction
```

```admonish info title="Read more"
For more information, read the [Awaited Reactions Guide](../premium/awaitedReactions.md).
```