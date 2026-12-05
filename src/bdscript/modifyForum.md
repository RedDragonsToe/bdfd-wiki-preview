# $modifyForum

Changes the defaults of a forum or media channel. Leave an argument empty (or use !unchanged) to keep its current value; use <none> to remove the default reaction or the post guidelines. Requires the Manage Channels permission

## Syntax
```
$modifyForum[Channel ID;(Default reaction;Sort order;Layout;Require tag;Post guidelines)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`
- `Default reaction` `(Type: String || Flag: Vacantable)`: An emoji, or none
- `Sort order` `(Type: Enum || Flag: Vacantable)`: latestActivity/creationDate
- `Layout` `(Type: Enum || Flag: Vacantable)`: notSet/list/gallery (forum channels only)
- `Require tag` `(Type: Bool || Flag: Vacantable)`
- `Post guidelines` `(Type: String || Flag: Vacantable)`: Up to 4096 characters, or none

## Example
```
$nomention
$modifyForum[$channelID;👍;latestActivity;notSet;yes;Read the posting guidelines before creating a post.]
```
