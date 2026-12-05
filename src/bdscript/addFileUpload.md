# $addFileUpload

Adds a file upload to a modal label. On submit, `$input[Field ID]` returns the link to the first file and `$inputValues[Field ID]` the links to all of them. Discord's links expire after 24 hours.

## Syntax
```
$addFileUpload[Field ID;Min files;Max files;File types;Label ID]
```

### Parameters
- `Field ID` `(Type: String || Flag: Required)`
- `Min files` `(Type: Integer || Flag: Emptiable)`: 0-10, defaults to 0. 0 makes the field optional
- `Max files` `(Type: Integer || Flag: Emptiable)`: 1-10, defaults to 1
- `File types` `(Type: String || Flag: Emptiable)`: Comma-separated `image`, `video`, `audio` or extensions like `.pdf`. Empty allows any file
- `Label ID` `(Type: String || Flag: Required)`

## Example
```
$nomention
$newModal[mi_modal;Mi formulario]
$addLabel[imageUploadLabelID;Upload image;A message for testing.]
$addFileUpload[imageUploadFieldID;1;1;image,video;imageUploadLabelID]
```
