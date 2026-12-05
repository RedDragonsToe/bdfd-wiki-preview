# $saveUploadedImage
<div class="functionTags">
  <span id="PremiumTag">Premium</span>
</div>

ONLY FOR PREMIUM BOTS. Saves the image uploaded to an `$addImageUpload` field as a custom image, so it shows in the app, and returns its permanent link. Returns nothing if no image was uploaded. Max 200 custom images per bot, 10 MB per image.

## Syntax
```
$saveUploadedImage[Field ID]
```

### Parameters
- `Field ID` `(Type: String || Flag: Required)`

## Example
```
$nomention
Result: $saveUploadedImage[profileImageUploadID]
```
