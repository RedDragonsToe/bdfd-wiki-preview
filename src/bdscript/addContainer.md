# $addContainer
<div class="functionTags">
  <span id="ComponentTag">Components v2</span>
</div>

Adds a container body to the message.

## Syntax
```
$addContainer[Container name;(Color hex;Spoiler?)]
```

```admonish warning title="Limit"
A message can have a maximum of 20 container bodies (40 container components).
```

```admonish fail title="It's important!"
The container body must contain [container components](#container-components), otherwise the function will not work!
```

### Parameters
- `Container name` `(Type: String || Flag: Required)`: Name for attaching other container components to the container body.
```admonish warning
You can't have multiple containers and [sections](./addSection.md) **with the same name** in one message. So for example, you can’t have two containers with the name set to `Container1`.
```

- `Color hex` `(Type: Color || Flag: Vacantable)`: The color hex to set the container border color as. You can also use color integer number.

- `Spoiler?` `(Type: Bool || Flag: Optional)`: Will the container have a spoiler effect?

## Container Components
- [`$addTextDisplay[]`](./addTextDisplay.md)
- [`$addSeparator[]`](./addSeparator.md)
- [`$addMediaGallery[]`](./addMediaGallery.md)

## Example
### Command trigger: `!community-night`
```
$nomention
$addContainer[CommunityNight;#5865F2;false]
$addTextDisplay[## Community night;CommunityNight]
$addTextDisplay[Join us this Friday at 8 PM UTC for games and chat.;CommunityNight]
$addSeparator[true;large;CommunityNight]
$addTextDisplay[**Where:** #events voice channel;CommunityNight]
$addTextDisplay[**Bring:** your favorite game and microphone;CommunityNight]
```

```discord yaml
- user_id: 803569638084313098
  username: RainbowKey
  color: "#E67E22"
  content: |
    !community-night
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: <none>
  embed:
    description: |
      ## Community night
      Join us this Friday at 8 PM UTC for games and chat.

      **Where:** #events voice channel
      **Bring:** your favorite game and microphone
    color: "#5865F2"
```

```admonish question title="What is this?"
How [`$addTextDisplay[]`](./addTextDisplay.md) works?
```
