# $triggerData
Returns a detail of the event that triggered the callback. It returns nothing when the event does not include that detail.

## Syntax
```
$triggerData[Property]
```

### Parameters
- `Property` `(Type: Enum || Flag: Required)`: The event detail to return.

### Properties
The API lists these property names. Which values are available depends on the event:

`event`, `serverID`, `channelID`, `messageID`, `userID`, `targetID`, `name`, `oldName`, `content`, `description`, `oldDescription`, `topic`, `emoji`, `emojiID`, `emojiName`, `isSuperReaction`, `messageAuthorID`, `messageIDs`, `count`, `timestamp`, `answerID`, `nickname`, `oldNickname`, `roles`, `addedRoles`, `removedRoles`, `rolesKnown`, `timeoutUntil`, `pending`, `boostingSince`, `oldChannelID`, `changed`, `muted`, `deafened`, `selfMuted`, `selfDeafened`, `streaming`, `camera`, `suppressed`, `channelType`, `parentID`, `position`, `nsfw`, `slowmode`, `isForumPost`, `archived`, `locked`, `appliedTags`, `ownerID`, `roleID`, `color`, `hoisted`, `mentionable`, `permissions`, `code`, `maxUses`, `maxAge`, `temporary`, `expiresAt`, `memberCount`, `systemChannelID`, `boostCount`, `boostLevel`, `entryID`, `action`, `actionType`, `reason`, `changedKeys`, `oldValue`, `newValue`, `ruleID`, `keyword`, `matchedContent`, `eventID`, `status`, `startTime`, `endTime`, and `location`.

## Example
```
$nomention
$triggerData[channelID]
```

This preview uses the channel ID shown in the [`$channelID`](./channelID.md) example. The returned value depends on the event that triggered the callback.

```discord yaml
- user_id: 803569638084313098
  username: RainbowKey
  color: "#E67E22"
  content: |
    !example
- username: BDFD Support
  user_id: 1009018156494368798
  color: "#378afa"
  bot: true
  verified: true
  content: |
    566370477967147018
```
