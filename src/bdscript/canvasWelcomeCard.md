# Canvas welcome card

This example combines canvas functions to create a welcome image with a background, a circular avatar, the server name, and the user's name. Canvas functions are available in BDScript 2.

## Preview

The preview uses a sample server and username. It illustrates the layout and does not execute BDScript.

```
$nomention
$canvasCreate[welcome_card;800;450]
$canvasImage[welcome_card;https://samplelib.com/png/sample-boat-400x300.png;0;0;800;450;0;cover]
$canvasCircle[welcome_card;400;225;110;#FFFFFF]
$canvasAvatar[welcome_card;$authorID;300;125;200;circle]
$canvasRect[welcome_card;80;342;640;88;#000000;20;50]
$canvasText[welcome_card;Welcome to BDFD Community;400;350;26;#FFFFFF;center;600;bold]
$canvasText[welcome_card;Kurito;400;384;22;#FFFFFF;center;600;regular]
$canvasAttach[welcome_card;welcome.png]
```

```discord yaml
- user_id: 688932681777414164
  username: Kurito
  color: "#E67E22"
  content: |
    !example
- username: BDFD Support
  user_id: 1538488635303792711
  color: "#378afa"
  bot: true
  verified: true
  content: "&nbsp;"
```

## Copy-ready BDScript 2 code

This version uses the current server and message author at runtime. The avatar URL requests a 1024-pixel source image before drawing it at 200 × 200 pixels.

```
$nomention
$canvasCreate[welcome_card;800;450]
$canvasImage[welcome_card;https://samplelib.com/png/sample-boat-400x300.png;0;0;800;450;0;cover]
$canvasCircle[welcome_card;400;225;110;#FFFFFF]
$canvasImage[welcome_card;$userAvatar[$authorID]?size=1024;300;125;200;200;100;cover]
$canvasRect[welcome_card;80;342;640;88;#000000;20;50]
$canvasText[welcome_card;Welcome to $serverName[$guildID];400;350;26;#FFFFFF;center;600;bold]
$canvasText[welcome_card;$username;400;384;22;#FFFFFF;center;600;regular]
$canvasAttach[welcome_card;welcome.png]
```
