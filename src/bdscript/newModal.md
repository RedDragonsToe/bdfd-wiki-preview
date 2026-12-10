# $newModal
Creates a new modal.

## Syntax
```
$newModal[Modal ID;Title]
```

### Parameters
- `Modal ID` `(Type: String || Flag: Required)`: The ID of the `$newModal[]` which is used in `$onInteraction[]` callback.
- `Title` `(Type: String || Flag: Required)`: The title displayed in the modal.

## Example
### Command trigger: `!feedback`
```
$nomention
Use the button below to send private feedback.
$addButton[no;open_feedback;Send feedback;primary]
```

### Command trigger: `$onInteraction[open_feedback]`
```
$nomention
$newModal[feedback_form;Send feedback]
$addTextInput[feedback_topic;short;Topic;3;80;yes;;Short summary]
$addTextInput[feedback_details;paragraph;Details;10;1000;yes;;Include what happened and any steps to reproduce]
```

### Command trigger: `$onInteraction[feedback_form]`
```
$nomention
$ephemeral
$channelSendMessage[YOUR_STAFF_CHANNEL_ID;**Feedback from $username** (`$authorID`) - **$input[feedback_topic]**: $input[feedback_details]]
$sendMessage[Thanks for sending feedback. The team has received it.]
```

```admonish note
Replace `YOUR_STAFF_CHANNEL_ID` with the numeric ID of a private staff channel where the bot can send messages. This keeps submitted details out of the public chat.
```

> For more info, see the [Modals Guide](../guides/general/interactions/modals/aboutModals.md).
