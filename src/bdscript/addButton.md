# $addButton
Adds a button to a message.

## Syntax
```
$addButton[New row?;Interaction ID/URL;Label;Style;(Disable?;Emoji;Message ID)]
```

### Parameters
- `New row?` `(Type: Bool || Flag: Required)`: If set to `yes`, the button will appear in a new row. If set to `no`, the button will appear in the same row as the previous button.

```admonish warning title="Limit"
A message can have a maximum of 25 buttons (5 rows of 5 buttons).
```

- `Interaction ID/URL` `(Type: String, URL || Flag: Required)`: Depending on the button type, you either set it to `Interaction ID` which is then used in `$onInteraction[ID]` callback or `URL` if it's a link button.

```admonish warning
**1.** Interactive buttons can't have duplicated `ID`'s in the same message. So for example, you can't have two buttons with the ID set to `test`.

**2.** If `URL` is used in the `Interaction ID/URL` argument, it **has to** start with `http://` or `https://`.
```

- `Label` `(Type: String || Flag: Emptiable)`: The text value visible on the button.
- `Style` `(Type: Enum || Flag: Required)`: It's used to specify the button's background color. If the button has a link/URL, you **have to** set the value to `link`. Check [this section](#button-style) for more details.
- `Disable?` `(Type: Bool || Flag: Vacantable)`: If set to `yes`, the button can't be pressed. Defaults to `no`.
- `Emoji` `(Type: Emoji || Flag: Vacantable)`: Adds an emoji inside the button. Emojis have to be either pasted as *unicode*, *alias* or be in the following format `<:emoji name:emoji ID>`.
- `Message ID` `(Type: Snowflake || Flag: Vacantable)`: Adds the button to the provided message ID. It's important to note that the provided message ID author **has to** be the bot.

## Button Style
Buttons can have different styles _(background colors)_.
Here, are all possible values for the `style` function argument.
- `primary` - Blue button
- `secondary` - Gray button
- `success` - Green button
- `danger` - Red button
- `link` - Redirect button

```discord yaml
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Buttons:
  components: 
    - 
      - type: primary
        label: Primary
      - type: primary
        label: Primary
        disabled: true
    - 
      - type: success
        label: Success
      - type: success
        label: Success
        disabled: true
    - 
      - type: destructive
        label: Danger
      - type: destructive
        label: Danger
        disabled: true
    - 
      - type: secondary
        label: Secondary
      - type: secondary
        label: Secondary
        disabled: true
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Other Buttons:
  components: 
    - 
      - type: secondary
        label: Link
        url: https://wiki.botdesignerdiscord.com
      - type: secondary
        label: Link
        disabled: true
        url: https://wiki.botdesignerdiscord.com
    - 
      - type: secondary
        label: Emoji
        emoji: https://em-content.zobj.net/thumbs/120/mozilla/36/heavy-black-heart_2764.png
```

```admonish failure
If `link` style is used, the button **won't send** any interactions!
```

## Example
### Command trigger: `!support`
```
$nomention
Choose the option that best matches what you need.
$addButton[no;support_rules;Read the rules;secondary]
$addButton[no;support_team;Contact the team;primary]
```

```discord yaml
- user_id: 803569638084313098
  username: RainbowKey
  color: "#E67E22"
  content: |
    !support
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Choose the option that best matches what you need.
  components:
  - 
     - type: secondary
       label: Read the rules
     - type: primary
       label: Contact the team
```

### Command trigger: `$onInteraction[support_rules]`
```
$nomention
$ephemeral
$sendMessage[Read #rules first. If you still need help, use the contact button.]
```

### Command trigger: `$onInteraction[support_team]`
```
$nomention
$ephemeral
$sendMessage[Describe the issue in #support and include any relevant details.]
```

```admonish info title="Read more"
For more information, read the [Buttons Guide](../guides/general/interactions/buttons/aboutButtons.md).
```
