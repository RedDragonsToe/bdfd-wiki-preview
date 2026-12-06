# $onInteractionPrefix
<div class="functionTags">
  <span id="CallbackTag">Callback</span>
</div>

*Triggered by a component interaction with a custom ID that starts with the specified text, unless `$onInteraction` handles that exact ID.*

`$onInteractionPrefix[Text]` is a [callback](./introduction.md), so set it as the command trigger, not in the command code. The command runs when a matching component interaction occurs.

## Syntax
```
$onInteractionPrefix[Text]
```

### Parameters
- `Text` `(Type: String || Flag: Required)`: Start of the custom ID.

## Example
1. Set a component's custom ID to start with `ticket-` (for example, `ticket-open`).
2. Create a command with `$onInteractionPrefix[ticket-]` as its trigger.
3. Add the response code:
    ```
    $nomention
    Ticket interaction received.
    ```

For more information about component custom IDs, see the [buttons guide](../guides/general/interactions/buttons/aboutButtons.md).
