# $channelData

Returns a property of a channel, thread, forum or forum post. Leave the channel ID empty to use the current channel. Lists are joined with the separator (default ", "); timestamps are Unix seconds

## Syntax
```
$channelData[Channel ID;Property;(Separator)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`
- `Property` `(Type: Enum || Flag: Required)`: name/type/topic/position/parentID/guildID/nsfw/slowmode/bitrate/userLimit/rtcRegion/videoQuality/flags/lastMessageID/lastPinTimestamp/permissionOverwrites/defaultAutoArchive/defaultThreadSlowmode/defaultReaction/defaultSortOrder/defaultLayout/requireTag/availableTags/availableTagIDs/appliedTags/appliedTagIDs/ownerID/messageCount/memberCount/totalMessagesSent/archived/locked/invitable/pinned/autoArchiveDuration/archiveTimestamp/createdTimestamp
- `Separator` `(Type: String || Flag: Optional)`

## Example
```
$nomention
Result: $channelData[$channelID;guildID;, ]
```
