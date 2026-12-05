# $addImageUpload

Adds an image upload field (PNG, JPEG or GIF) to a modal. On submit, `$input[Field ID]` returns Discord's link to the image, which expires after 24 hours. Use `$saveUploadedImage[Field ID]` to keep it.

## Syntax
```
$addImageUpload[Field ID;Label;(Description;Required)]
```

### Parameters
- `Field ID` `(Type: String || Flag: Required)`
- `Label` `(Type: String || Flag: Required)`: max 45 characters
- `Description` `(Type: String || Flag: Vacantable)`: max 100 characters
- `Required` `(Type: Bool || Flag: Optional)`: Defaults to `yes`

## Example
```
$nomention
Result: $addImageUpload[profileImageFieldID;Upload profile image;Upload a JPG or PNG image.;yes]
```
