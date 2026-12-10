# $sendEmbedMessage
Sends an embed message to the provided channel. Not needed fields can be left empty.

## Syntax
```
$sendEmbedMessage[Channel ID;Content;(Title;Title URL;Description;Color hex;Author;Author icon;Footer;Footer icon;Thumbnail;Image;Add timestamp?;Return ID?)]
```

### Parameters 
- `Channel ID` `(Type: Snowflake || Flag: Required)`: The ID of the channel where the message will be sent to.
- `Content` `(Type: String || Flag: Emptiable)`: The text that is shown above the embed.
- `Title` `(Type: String || Flag: Vacantable)`: The text that will be used as the title.
- `Title URL` `(Type: URL || Flag: Vacantable)`: The URL that will be applied to the title.
- `Description` `(Type: String || Flag: Vacantable)`: The description that will be applied to the embed.
- `Color hex` `(Type: Color || Flag: Vacantable)`: The color hex to set the embed border color as. You can also use color integer number.

- `Author` `(Type: String || Flag: Vacantable )`: The text that appears at the author.
- `Author icon` `(Type: URL || Flag: Vacantable)`: The image that appears next to the author. Must be a valid image URL.
- `Footer` `(Type: String || Flag: Vacantable)`: The text to set the footer as.
- `Footer icon` `(Type: URL || Flag: Vacantable)`: The image that appears next to the footer. Must be a valid image URL.
- `Thumbnail` `(Type: URL || Flag: Vacantable)`: The image to set as the thumbnail.
- `Image` `(Type: URL || Flag: Vacantable)`: The image that appears above the footer. Must be a valid image URL.
- `Add timestamp?` `(Type: Bool || Flag: Vacantable)`: Adds a timestamp to the footer (use `yes` or `no`).
- `Return ID?` `(Type: Bool || Flag: Vacantable)`: Outputs the message ID outside the embed (use `yes` or `no`).

## Example
### Command trigger: `!welcome`
This welcome embed greets the member who runs the command and uses the current server name and their avatar.
```
$nomention
$sendEmbedMessage[$channelID;;Welcome, $username!;;Welcome to $serverName[$guildID]! Please read #rules and introduce yourself in #introductions.;#5865F2;$serverName[$guildID];$authorAvatar;We hope you enjoy your stay.;$authorAvatar;$authorAvatar;;no;no]
```

```discord yaml
- user_id: 803569638084313098
  username: RainbowKey
  color: "#E67E22"
  content: |
    !welcome
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  embed:
    title: Welcome, RainbowKey!
    description: "Welcome to Bot Designer For Discord! Please read #rules and introduce yourself in #introductions."
    color: "#5865F2"
    author:
      text: Bot Designer For Discord
      image: https://cdn.discordapp.com/embed/avatars/0.png
    footer:
      text: We hope you enjoy your stay.
      image: https://cdn.discordapp.com/embed/avatars/0.png
    thumbnail: https://cdn.discordapp.com/embed/avatars/0.png
```

