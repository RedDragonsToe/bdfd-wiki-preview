# $addSoundboardSound

Adds an MP3 or OGG sound (up to 512 KB and 5.2 seconds) to the server's soundboard. Requires the Create Expressions permission

## Syntax
```
$addSoundboardSound[Name;URL;(Volume;Emoji;Return ID)]
```

### Parameters
- `Name` `(Type: String || Flag: Required)`
- `URL` `(Type: URL || Flag: Required)`
- `Volume` `(Type: Float || Flag: Vacantable)`: 0 to 100 percent. Defaults to 100
- `Emoji` `(Type: Emoji || Flag: Vacantable)`
- `Return ID` `(Type: Bool || Flag: Vacantable)`: Returns the new sound's ID

## Example
```
$nomention
$addSoundboardSound[Test sound;https://dailysounds.org/stream/u_6137_voice_261112_141349.mp3;1.5;👍;yes]
```
