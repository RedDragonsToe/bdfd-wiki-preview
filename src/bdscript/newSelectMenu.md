# $newSelectMenu
Adds a select menu to a message.

## Syntax
```
$newSelectMenu[Menu ID;Min;Max;(Placeholder;Message ID)]
```

### Parameters 
- `Menu ID` `(Type: String || Flag: Required)`: The menu ID which is used in the `$onInteraction[]` callback and inside the first argument of `$addSelectMenuOption[]`.
- `Min` `(Type: Integer || Flag: Required)`: The minimum amount of values that can be selected.
- `Max` `(Type: Integer || Flag: Required)`: The maximum amount of values that can be selected.
- `Placeholder` `(Type: String || Flag: Vacantable)`: The text that appears if no option is selected.
- `Message ID` `(Type: Snowflake || Flag: Vacantable)`: The ID of a message that should have a select menu added to it. By default, it's the bot's response.

## Example
### Command trigger: `!help`
```
$nomention
Choose a topic to get the right resource.
$newSelectMenu[help_topics;1;1;Select a help topic]
$addSelectMenuOption[help_topics;Getting started;getting_started;Learn the basics of BDScript]
$addSelectMenuOption[help_topics;Commands;commands;Find commands and examples]
$addSelectMenuOption[help_topics;Troubleshooting;troubleshooting;Get help with a bot issue]
```

### Command trigger: `$onInteraction[help_topics]`
The selected option's value is available in `$message`.
```
$nomention
$ephemeral
$if[$message==getting_started]
$sendMessage[Start with the BDScript guide, then try a simple command in your bot.]
$elseif[$message==commands]
$sendMessage[Browse the function list and open a function page for syntax and examples.]
$elseif[$message==troubleshooting]
$sendMessage[Share the error message and the command you were testing in the support channel.]
$endif
```

> For more info, see the [Select Menu Guide](../guides/general/interactions/selectMenus/aboutSelectMenu.md).
