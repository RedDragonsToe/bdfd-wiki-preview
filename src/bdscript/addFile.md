# $addFile

Shows a file added with `$addAttachment` as a file component, so it can be placed in a container and marked as a spoiler. Attachments without a file component are shown at the end of the message. Components v2 feature.

## Syntax
```
$addFile[Attachment name;Spoiler;(Container ID)]
```

### Parameters
- `Attachment name` `(Type: String || Flag: Required)`: Name of a file added with `$addAttachment`, e.g. `report.pdf`.
- `Spoiler` `(Type: Bool || Flag: Emptiable)`: Whether the file should be marked as a spoiler.
- `Container ID` `(Type: String || Flag: Optional)`: Optional ID of the container to put the file in.

## Example
```
$nomention
$addFile[report.pdf;yes;]
```
