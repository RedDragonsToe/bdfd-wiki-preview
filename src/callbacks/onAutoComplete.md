# $onAutoComplete
<div class="functionTags">
  <span id="CallbackTag">Callback</span>
</div>

*Can be used to return option suggestions in slash commands.*

`$onAutoComplete[Name]` is a callback, so set it as the command trigger, not in the command code. `Name` is the name of the slash command.

## Syntax
```
$onAutoComplete[Name]
```

### Parameters
- `Name` `(Type: String || Flag: Required)`: Slash command name.

## Example
1. Enable autocomplete for an option in the slash command settings. An option using autocomplete cannot also have preset choices, and can return up to 25 suggestions.
2. Create a command with `$onAutoComplete[search]` as its trigger, where `search` is the slash command name.
3. Add this code to the callback command:

```
$nomention
$appendOptionSuggestion[$autoCompleteOptionName-$autoCompleteOptionValue;$autoCompleteOptionValue]
```

This displays the current option name and typed value as the suggestion label, and uses the typed value as the suggestion value. See the [autocomplete guide](../guides/general/interactions/slashCommands/autoComplete.md) for the full setup.
