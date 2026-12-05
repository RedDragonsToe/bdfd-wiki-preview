# $followUp

Sends a follow-up message for the current interaction right away. If the interaction hasn't been answered yet, a slash command's follow-up becomes its first reply and the normal response is sent after it as a new message; a button or select menu is deferred first, so the normal response still updates its message. After `$defer` in a slash command, the first follow-up replaces the "thinking…" message and keeps its visibility

## Syntax
```
$followUp[Content;(Ephemeral;Return ID)]
```

### Parameters
- `Content` `(Type: String || Flag: Required)`
- `Ephemeral` `(Type: Bool || Flag: Vacantable)`
- `Return ID` `(Type: Bool || Flag: Vacantable)`

## Example
```
$nomention
$followUp[Your request is complete.;yes;yes]
```
