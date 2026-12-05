<div class="content-card function-title-bubble" style="background-color: #1e1e1e;">
<h3>User Data</h3>
<p>Returns a property of a Discord user. Image properties return a URL and are empty when not set.</p>
</div>

## Syntax
```
$userData[User ID;Property]
```

### Parameters
- `User ID` `(Type: Snowflake || Flag: Emptiable)`: Defaults to the author.
- `Property` `(Type: Enum || Flag: Required)`: One of:
  - `globalName`, `serverTag`, `serverTagGuildID`, `serverTagBadge`
  - `avatarDecoration`, `avatarDecorationSKU`, `nameplate`, `nameplateSKU`
  - `nameplateLabel`, `nameplatePalette`, `isSystem`, `isBot`, `publicFlags`

## Example
```
$nomention
Display name: $userData[$authorID;globalName]
Server tag: $userData[$authorID;serverTag]
Is bot?: $userData[$authorID;isBot]
```
