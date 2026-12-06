# Changelog

<style>
.editPage {
  visibility: hidden;
}
</style>

# 2026

## December
<details class="changelog-disclosure"><summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">170 changes</span></summary>

<details class="changelog-disclosure"><summary><span class="changelog-title">Messages and polls</span><span class="changelog-count">14</span></summary>

- Added [`$forwardMessage[]`](./bdscript/forwardMessage.md).
- Added [`$silent`](./bdscript/silent.md).
- Added [`$suppressEmbeds[]`](./bdscript/suppressEmbeds.md).
- Added [`$addMessageSticker[]`](./bdscript/addMessageSticker.md).
- Added `$getMessages[]`.
- Added `$pinnedMessages[]`.
- Added [`$deleteMessages[]`](./bdscript/deleteMessages.md).
- Added [`$searchMessages[]`](./bdscript/searchMessages.md).
- Added [`$newPoll[]`](./bdscript/newPoll.md).
- Added [`$addPollAnswer[]`](./bdscript/addPollAnswer.md).
- Added [`$pollResult[]`](./bdscript/pollResult.md).
- Added [`$pollVoters[]`](./bdscript/pollVoters.md).
- Added [`$endPoll[]`](./bdscript/endPoll.md).
- Added [`$removeUserReaction[]`](./bdscript/removeUserReaction.md).

</details>

<details class="changelog-disclosure"><summary><span class="changelog-title">Channels, forums, and threads</span><span class="changelog-count">15</span></summary>

- Added [`$channelData[]`](./bdscript/channelData.md).
- Added [`$modifyVoiceChannel[]`](./bdscript/modifyVoiceChannel.md).
- Added [`$deleteChannelPerms[]`](./bdscript/deleteChannelPerms.md).
- Added [`$followChannel[]`](./bdscript/followChannel.md).
- Added [`$startForumPost[]`](./bdscript/startForumPost.md).
- Added [`$forumTags[]`](./bdscript/forumTags.md).
- Added [`$addForumTag[]`](./bdscript/addForumTag.md).
- Added [`$deleteForumTag[]`](./bdscript/deleteForumTag.md).
- Added [`$setPostTags[]`](./bdscript/setPostTags.md).
- Added [`$modifyForum[]`](./bdscript/modifyForum.md).
- Added [`$joinThread[]`](./bdscript/joinThread.md).
- Added [`$leaveThread[]`](./bdscript/leaveThread.md).
- Added [`$threadMembers[]`](./bdscript/threadMembers.md).
- Added [`$activeThreads[]`](./bdscript/activeThreads.md).
- Added [`$archivedThreads[]`](./bdscript/archivedThreads.md).

</details>

<details class="changelog-disclosure"><summary><span class="changelog-title">Voice, stages, and soundboards</span><span class="changelog-count">15</span></summary>

- Added [`$voiceChannelID`](./bdscript/voiceChannelID.md).
- Added [`$voiceMembers[]`](./bdscript/voiceMembers.md).
- Added [`$voiceUserCount[]`](./bdscript/voiceUserCount.md).
- Added [`$moveMember[]`](./bdscript/moveMember.md).
- Added [`$disconnectMember[]`](./bdscript/disconnectMember.md).
- Added [`$serverMute[]`](./bdscript/serverMute.md).
- Added [`$serverDeafen[]`](./bdscript/serverDeafen.md).
- Added [`$startStage[]`](./bdscript/startStage.md).
- Added [`$endStage[]`](./bdscript/endStage.md).
- Added [`$stageTopic[]`](./bdscript/stageTopic.md).
- Added [`$inviteToSpeak[]`](./bdscript/inviteToSpeak.md).
- Added [`$setVoiceStatus[]`](./bdscript/setVoiceStatus.md).
- Added [`$soundboardSounds[]`](./bdscript/soundboardSounds.md).
- Added [`$addSoundboardSound[]`](./bdscript/addSoundboardSound.md).
- Added [`$deleteSoundboardSound[]`](./bdscript/deleteSoundboardSound.md).

</details>

<details class="changelog-disclosure"><summary><span class="changelog-title">Servers</span><span class="changelog-count">14</span></summary>

- Added `$serverData[]`.
- Added [`$modifyServer[]`](./bdscript/modifyServer.md).
- Added `$auditLog[]`.
- Added `$pauseInvites[]`.
- Added `$pauseDMs[]`.
- Added `$pruneCount[]`.
- Added [`$prune[]`](./bdscript/prune.md).
- Added `$welcomeScreen[]`.
- Added [`$modifyWelcomeScreen[]`](./bdscript/modifyWelcomeScreen.md).
- Added `$onboarding[]`.
- Added [`$modifyOnboarding[]`](./bdscript/modifyOnboarding.md).
- Added `$serverWidget[]`.
- Added `$integrations[]`.
- Added [`$deleteIntegration[]`](./bdscript/deleteIntegration.md).

</details>

<details class="changelog-disclosure"><summary><span class="changelog-title">Members and roles</span><span class="changelog-count">9</span></summary>

- Added `$memberData[]`.
- Added `$userData[]`.
- Added `$searchMembers[]`.
- Added [`$bulkBan[]`](./bdscript/bulkBan.md).
- Added [`$setMemberFlags[]`](./bdscript/setMemberFlags.md).
- Added [`$roleData[]`](./bdscript/roleData.md).
- Added [`$setRolePosition[]`](./bdscript/setRolePosition.md).
- Added [`$roleIcon[]`](./bdscript/roleIcon.md).
- Added [`$roleGradient[]`](./bdscript/roleGradient.md).

</details>

<details class="changelog-disclosure"><summary><span class="changelog-title">Emojis, stickers, invites, and webhooks</span><span class="changelog-count">16</span></summary>

- Added `$emojiData[]`.
- Added [`$modifyEmoji[]`](./bdscript/modifyEmoji.md).
- Added [`$appEmoji[]`](./bdscript/appEmoji.md).
- Added [`$addAppEmoji[]`](./bdscript/addAppEmoji.md).
- Added [`$deleteAppEmoji[]`](./bdscript/deleteAppEmoji.md).
- Added [`$serverStickers[]`](./bdscript/serverStickers.md).
- Added [`$stickerData[]`](./bdscript/stickerData.md).
- Added [`$modifySticker[]`](./bdscript/modifySticker.md).
- Added [`$createInvite[]`](./bdscript/createInvite.md).
- Added [`$deleteInvite[]`](./bdscript/deleteInvite.md).
- Added [`$serverInvites[]`](./bdscript/serverInvites.md).
- Added [`$channelInvites[]`](./bdscript/channelInvites.md).
- Added [`$webhookModify[]`](./bdscript/webhookModify.md).
- Added [`$channelWebhooks[]`](./bdscript/channelWebhooks.md).
- Added [`$webhookEditMessage[]`](./bdscript/webhookEditMessage.md).
- Added [`$webhookDeleteMessage[]`](./bdscript/webhookDeleteMessage.md).

</details>

<details class="changelog-disclosure"><summary><span class="changelog-title">Interactions, AutoMod, and events</span><span class="changelog-count">17</span></summary>

- Added [`$interactionData[]`](./bdscript/interactionData.md).
- Added [`$followUp[]`](./bdscript/followUp.md).
- Added [`$editFollowUp[]`](./bdscript/editFollowUp.md).
- Added [`$deleteFollowUp[]`](./bdscript/deleteFollowUp.md).
- Added [`$newAutoModRule[]`](./bdscript/newAutoModRule.md).
- Added [`$addAutoModKeyword[]`](./bdscript/addAutoModKeyword.md).
- Added [`$addAutoModAction[]`](./bdscript/addAutoModAction.md).
- Added [`$autoModExempt[]`](./bdscript/autoModExempt.md).
- Added [`$createAutoModRule[]`](./bdscript/createAutoModRule.md).
- Added [`$autoModRules[]`](./bdscript/autoModRules.md).
- Added [`$deleteAutoModRule[]`](./bdscript/deleteAutoModRule.md).
- Added [`$createEvent[]`](./bdscript/createEvent.md).
- Added [`$modifyEvent[]`](./bdscript/modifyEvent.md).
- Added [`$deleteEvent[]`](./bdscript/deleteEvent.md).
- Added [`$eventData[]`](./bdscript/eventData.md).
- Added [`$eventUsers[]`](./bdscript/eventUsers.md).
- Added [`$serverEvents[]`](./bdscript/serverEvents.md).

</details>

<details class="changelog-disclosure"><summary><span class="changelog-title">Bot and monetization</span><span class="changelog-count">6</span></summary>

- Added [`$setBotStatus[]`](./bdscript/setBotStatus.md).
- Added [`$modifyBotMember[]`](./bdscript/modifyBotMember.md).
- Added [`$hasEntitlement[]`](./bdscript/hasEntitlement.md).
- Added [`$userEntitlements[]`](./bdscript/userEntitlements.md).
- Added [`$consumeEntitlement[]`](./bdscript/consumeEntitlement.md).
- Added [`$skus[]`](./bdscript/skus.md).

</details>

<details class="changelog-disclosure"><summary><span class="changelog-title">Expanded functions</span><span class="changelog-count">8</span></summary>

- Updated [`$getMessage[]`](./bdscript/getMessage.md).
- Updated [`$createChannel[]`](./bdscript/createChannel.md).
- Updated [`$startThread[]`](./bdscript/startThread.md).
- Updated [`$banID[]`](./bdscript/banID.md).
- Updated [`$webhookSend[]`](./bdscript/webhookSend.md).
- Updated [`$getReactions[]`](./bdscript/getReactions.md).
- Updated `$reactionCount[]`.
- Updated [`$getInviteInfo[]`](./bdscript/getInviteInfo.md).

</details>

<details class="changelog-disclosure"><summary><span class="changelog-title">math and utility functions</span><span class="changelog-count">28</span></summary>

<details class="changelog-disclosure"><summary><span class="changelog-title">Numbers</span><span class="changelog-count">8</span></summary>

- Added [`$abs[]`](./bdscript/abs.md).
- Added [`$pow[]`](./bdscript/pow.md).
- Added [`$clamp[]`](./bdscript/clamp.md).
- Added [`$average[]`](./bdscript/average.md).
- Added [`$median[]`](./bdscript/median.md).
- Added [`$truncate[]`](./bdscript/truncate.md).
- Added [`$percentage[]`](./bdscript/percentage.md).
- Added [`$sign[]`](./bdscript/sign.md).

</details>

<details class="changelog-disclosure"><summary><span class="changelog-title">Display</span><span class="changelog-count">5</span></summary>

- Added [`$abbreviateNumber[]`](./bdscript/abbreviateNumber.md).
- Added [`$toOrdinal[]`](./bdscript/toOrdinal.md).
- Added [`$progressBar[]`](./bdscript/progressBar.md).
- Added [`$formatDuration[]`](./bdscript/formatDuration.md).
- Added [`$romanNumeral[]`](./bdscript/romanNumeral.md).

</details>

<details class="changelog-disclosure"><summary><span class="changelog-title">Random</span><span class="changelog-count">2</span></summary>

- Added `$randomInt[]`.
- Added [`$randomWeighted[]`](./bdscript/randomWeighted.md).

</details>

<details class="changelog-disclosure"><summary><span class="changelog-title">Lists</span><span class="changelog-count">2</span></summary>

- Added [`$listSum[]`](./bdscript/listSum.md).
- Added [`$jsonArraySum[]`](./bdscript/jsonArraySum.md).

</details>

<details class="changelog-disclosure"><summary><span class="changelog-title">Advanced</span><span class="changelog-count">11</span></summary>

- Added [`$convertBase[]`](./bdscript/convertBase.md).
- Added [`$gcd[]`](./bdscript/gcd.md).
- Added [`$lcm[]`](./bdscript/lcm.md).
- Added [`$isPrime[]`](./bdscript/isPrime.md).
- Added [`$factorial[]`](./bdscript/factorial.md).
- Added `$bitwise[]`.
- Added [`$logarithm[]`](./bdscript/logarithm.md).
- Added [`$sine[]`](./bdscript/sine.md).
- Added [`$cosine[]`](./bdscript/cosine.md).
- Added [`$tangent[]`](./bdscript/tangent.md).
- Added [`$mathConstant[]`](./bdscript/mathConstant.md).

</details>

<details class="changelog-disclosure"><summary><span class="changelog-title">Improved functions</span><span class="changelog-count">5</span></summary>

- Improved [`$sqrt[]`](./bdscript/sqrt.md).
- Improved [`$calculate[]`](./bdscript/calculate.md).
- Improved [`$modulo[]`](./bdscript/modulo.md).
- Improved [`$numberSeparator[]`](./bdscript/numberSeparator.md).
- Improved [`$random[]`](./bdscript/random.md).

</details>

</details>

<details class="changelog-disclosure"><summary><span class="changelog-title">BDScript 2 Canvas functions</span><span class="changelog-count">14</span></summary>

- Added [`$canvasCreate[]`](./bdscript/canvasCreate.md).
- Added [`$canvasAttach[]`](./bdscript/canvasAttach.md).
- Added [`$canvasRect[]`](./bdscript/canvasRect.md).
- Added [`$canvasCircle[]`](./bdscript/canvasCircle.md).
- Added [`$canvasLine[]`](./bdscript/canvasLine.md).
- Added [`$canvasProgressBar[]`](./bdscript/canvasProgressBar.md).
- Added [`$canvasGradient[]`](./bdscript/canvasGradient.md).
- Added [`$canvasImage[]`](./bdscript/canvasImage.md).
- Added [`$canvasAvatar[]`](./bdscript/canvasAvatar.md).
- Added [`$canvasEmoji[]`](./bdscript/canvasEmoji.md).
- Added [`$canvasBlur[]`](./bdscript/canvasBlur.md).
- Added [`$canvasText[]`](./bdscript/canvasText.md).
- Added [`$canvasWrapText[]`](./bdscript/canvasWrapText.md).
- Added [`$canvasMeasureText[]`](./bdscript/canvasMeasureText.md).

</details>

<details class="changelog-disclosure"><summary><span class="changelog-title">JSON, date, text, and role functions</span><span class="changelog-count">9</span></summary>

<details class="changelog-disclosure"><summary><span class="changelog-title">JSON</span><span class="changelog-count">1</span></summary>

- Added [`$jsonKeys[]`](./bdscript/jsonKeys.md).

</details>

<details class="changelog-disclosure"><summary><span class="changelog-title">Dates</span><span class="changelog-count">3</span></summary>

- Added `$weekday[]`.
- Added `$calendarWeek[]`.
- Added `$parseDate[]`.

</details>

<details class="changelog-disclosure"><summary><span class="changelog-title">Text</span><span class="changelog-count">3</span></summary>

- Added `$startsWith[]`.
- Added `$endsWith[]`.
- Added `$reverseText[]`.

</details>

<details class="changelog-disclosure"><summary><span class="changelog-title">Roles</span><span class="changelog-count">2</span></summary>

- Added `$hasAllRoles[]`.
- Added `$hasAnyRoles[]`.

</details>

</details>

</details>

<details class="changelog-disclosure"><summary><span class="changelog-title">Callbacks</span><span class="changelog-count">32</span></summary>

<details class="changelog-disclosure"><summary><span class="changelog-title">Messages</span><span class="changelog-count">5</span></summary>

- Added [`$onMessageUpdate`](./callbacks/onMessageUpdate.md).
- Added [`$onBulkDelete`](./callbacks/onBulkDelete.md).
- Added [`$onPinsUpdate`](./callbacks/onPinsUpdate.md).
- Added [`$onPollVote`](./callbacks/onPollVote.md).
- Added [`$onPollVoteRemove`](./callbacks/onPollVoteRemove.md).

</details>

<details class="changelog-disclosure"><summary><span class="changelog-title">Premium reactions</span><span class="changelog-count">2</span></summary>

- Added [`$onReactionAdd`](./callbacks/onReactionAdd.md).
- Added [`$onReactionRemove`](./callbacks/onReactionRemove.md).

</details>

<details class="changelog-disclosure"><summary><span class="changelog-title">Members</span><span class="changelog-count">2</span></summary>

- Added [`$onMemberUpdate`](./callbacks/onMemberUpdate.md).
- Added [`$onBoost`](./callbacks/onBoost.md).
- [`$onMemberUpdate`](./callbacks/onMemberUpdate.md) and [`$onBoost`](./callbacks/onBoost.md) require the Server Members Intent.

</details>

<details class="changelog-disclosure"><summary><span class="changelog-title">Voice</span><span class="changelog-count">4</span></summary>

- Added [`$onVoiceJoin`](./callbacks/onVoiceJoin.md).
- Added [`$onVoiceLeave`](./callbacks/onVoiceLeave.md).
- Added [`$onVoiceMove`](./callbacks/onVoiceMove.md).
- Added [`$onVoiceUpdate`](./callbacks/onVoiceUpdate.md).

</details>

<details class="changelog-disclosure"><summary><span class="changelog-title">Channels</span><span class="changelog-count">3</span></summary>

- Added [`$onChannelCreate`](./callbacks/onChannelCreate.md).
- Added [`$onChannelUpdate`](./callbacks/onChannelUpdate.md).
- Added [`$onChannelDelete`](./callbacks/onChannelDelete.md).

</details>

<details class="changelog-disclosure"><summary><span class="changelog-title">Threads and forum posts</span><span class="changelog-count">3</span></summary>

- Added [`$onThreadCreate`](./callbacks/onThreadCreate.md).
- Added [`$onThreadUpdate`](./callbacks/onThreadUpdate.md).
- Added [`$onThreadDelete`](./callbacks/onThreadDelete.md).

</details>

<details class="changelog-disclosure"><summary><span class="changelog-title">Roles</span><span class="changelog-count">3</span></summary>

- Added [`$onRoleCreate`](./callbacks/onRoleCreate.md).
- Added [`$onRoleUpdate`](./callbacks/onRoleUpdate.md).
- Added [`$onRoleDelete`](./callbacks/onRoleDelete.md).

</details>

<details class="changelog-disclosure"><summary><span class="changelog-title">Server and bot</span><span class="changelog-count">5</span></summary>

- Added [`$onServerUpdate`](./callbacks/onServerUpdate.md).
- Added [`$onInviteCreate`](./callbacks/onInviteCreate.md).
- Added [`$onInviteDelete`](./callbacks/onInviteDelete.md).
- Added [`$onBotJoin`](./callbacks/onBotJoin.md).
- Added [`$onBotLeave`](./callbacks/onBotLeave.md).

</details>

<details class="changelog-disclosure"><summary><span class="changelog-title">Moderation</span><span class="changelog-count">2</span></summary>

- Added [`$onAuditLog`](./callbacks/onAuditLog.md).
- Added [`$onAutoModAction`](./callbacks/onAutoModAction.md).

</details>

<details class="changelog-disclosure"><summary><span class="changelog-title">Scheduled events</span><span class="changelog-count">3</span></summary>

- Added [`$onEventCreate`](./callbacks/onEventCreate.md).
- Added [`$onEventUpdate`](./callbacks/onEventUpdate.md).
- Added [`$onEventDelete`](./callbacks/onEventDelete.md).

</details>

<details class="changelog-disclosure"><summary><span class="changelog-title">Related trigger functions</span><span class="changelog-count">2</span></summary>

- Added [`$onInteractionPrefix[]`](./callbacks/onInteractionPrefix.md).
- Added [`$triggerData[]`](./bdscript/triggerData.md).

</details>

</details>

<details><summary>Previous Updates</summary>

## November
- Released BDFD app v2.13.1 with multi-command AI drafts, suggested variables, per-command diffs, safety flags, and an option to ask AI to fix compilation errors. Redesigned hosting status checks, added Interactions Endpoint URL detection and clearing, added dashboard pull-to-refresh, and improved free-time countdowns.
- Added modal functions `$addLabel[]`, `$addFileUpload[]`, `$addImageUpload[]`, `$addRadioGroup[]`, `$addRadioGroupOption[]`, `$addCheckboxGroup[]`, `$addCheckboxGroupOption[]`, `$addCheckbox[]`, and `$inputValues[]`.
- Updated `$input[]`, `$addTextInput[]`, and `$addTextDisplay[]`, and enabled select functions inside modal labels.
- Added premium custom-image functions `$saveUploadedImage[]`, `$customImageURL[]`, `$customImageExists[]`, `$customImageCount`, and `$deleteCustomImage[]`; updated `$customImage[]`.
- Added `$addAttachment[]`, `$addFile[]`, and `$addSelectDefaultValue[]`; updated `$addButtonCV2[]` and `$addStringSelectOption[]`.
- Added utility functions `$banCount[]`, `$botCount[]`, `$findGuild[]`, `$channelPerms[]`, `$cloneChannel[]`, `$addSticker[]`, `$deleteStickers[]`, `$deleteEmojis[]`, `$reactionCount[]`, `$emojisFromMessage[]`, and `$findNumbers[]`.
- Improved modal validation and error messages.

## October
- Released BDFD app v2.13.0 with an AI command builder for creating and editing commands and live BDScript syntax-error highlighting.
- Added `$getCreationDateTimestamp[]`, `$checkChannelPermissions[]`, and `$roleMembersList[]`.

## August
- Released BDFD app v2.11.6 with restored Android Discord login, improved handling of large command previews, preserved syntax highlighting when autocomplete is unavailable, and account-screen refinements.
- Released v2.12.0 with an app-wide visual refresh, updated Discord permissions, improved default invite permissions, and a faster code editor.

## July
- Released BDFD app v2.11.0 with a faster code editor featuring syntax highlighting, autocomplete, and line numbers; added configurable hosting-time reminders and fixed command saving and link-opening issues.
- Released v2.11.1 with a refreshed editor, code wrapping, interface density settings, and stability fixes.
- Released v2.11.2 with an offline-ready token tutorial, token input validation, a legacy editor shortcut, and fixes for editor selection and hosting reminders.
- Released v2.11.3 with 14 additional app languages, slash-command option reordering, a BDScript 1 notice, and stability fixes.

## June
- Released BDFD app v2.10.1 with clearer hosting status when hosting time expires, slash-command duplicate validation, a safer command deletion dialog, and stability fixes.

## April
- Launched BDScript Store, a platform for sharing and browsing commands; script search was added later in the month.
- Added `$aiWithCtx[]`, `$aiDecide[]`, and `$aiDecideWithCtx[]`.
- Added `$aiAgent[]` for AI-assisted BDScript tool calls and `$listVar[]` to list a bot's variable names.

## February
- Released BDFD app v2.9.0 with editor options to hide line numbers and stay in the command editor after saving, a function-list scroll-to-top button, a copy-function button, and update notifications.
- Fixed commands exceeding the allowed length, development guild settings validation, and iOS notifications.
- Improved Components V2 error messages, then rolled them out to all bots.
- Updated permission functions for Discord's new permissions.

## January
Added Components V2 functions:
- Added `$addTextDisplay[]`
- Added `$addSeparator[]`
- Added `$addContainer[]`
- Added `$addSection[]`
- Added `$addThumbnail[]`
- Added `$addMediaGallery[]`
- Added `$addMediaGalleryItem[]`
- Added `$addActionRow[]`
- Added `$addButtonCV2[]`
- Added `$addMentionableSelect[]`
- Added `$getMentionableSelectUserID[]`
- Added `$getMentionableSelectUserIDs[]`
- Added `$getMentionableSelectUserCount`
- Added `$addUserSelect`
- Added `$getUserSelectUserID`
- Added `$getUserSelectUserIDs`
- Added `$getUserSelectUserCount`
- Added `$addRoleSelect`
- Added `$getRoleSelectRoleID`
- Added `$getRoleSelectRoleIDs`
- Added `$getRoleSelectRoleCount`

</details>

# 2025

## December

- Added "Sign out other sessions" button
- Smoother animations in the app
- Redesigned Premium Points shop
- A lot of app bug fixes
- HTTP Timeout Limit: 5s > 35s
- AI Quota: 5000 > 10000
- Log Quota: 1500 > 3000
- Updated BDFD App icon for Android

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">3</span></summary>

- Fixed `$ceil[]`
- Fixed `$floor[]`
- Fixed `$getLeaderboardPosition[]`
</details>

<details><summary>Previous Updates</summary>

## November

- Major improvements to hosting infrastructure
- Reworked bot status preview
- HTTP Timeout Limit: 15s > 5s

## October

- Added setting to disable code highlighting in the command editor

## September

- Updated BDFD App icon for iOS 26
- Reworked bot list

## July

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">1</span></summary>

- BDScript bug fixes
</details>

## February

- Fixed app crashing during premium points purchases

## January

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">24</span></summary>

- Added `$afkChannelID`
- Added `$afkTimeout[]`
- Added `$boostLevel`
- Added `$byteCount[]`
- Added `$commandFolder`
- Added `$commandName`
- Added `$commandTrigger`
- Added `$emojiExists[]`
- Added `$emojiName[]`
- Added `$getAttachments[]`
- Added `$getSlowmode[]`
- Added `$guildBanner[]`
- Added `$isEmojiAnimated[]`
- Added `$isMessageEdited[]`
- Added `$lastMessageID`
- Added `$lastPinTimestamp`
- Added `$linesCount[]`
- Added `$messageEditedTimestamp[]`
- Added `$rolePerms[]`
- Added `$rulesChannelID[]`
- Added `$systemChannelID`
- Added `$threadMessageCount`
- Added `$threadUserCount`
- Added `$voiceUserLimit[]`
</details>

</details>

# 2024

## August

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">7</span></summary>

- Added `$log[]`
- Added `$logQuota`
- Added `$suppressErrorLogging`
- Added `$ceil[]`
- Added `$floor[]`
- Added `$sqrt[]`
- Added `$isInteger[]`
</details>

<details><summary>Previous Updates</summary>

## July

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">3</span></summary>

- Added `$setUserRoles[]`
- Added `$getLeaderboardPosition[]`
- Added `$isBooster[]`
</details>

## June

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">2</span></summary>

- Added `$ai[]`
- Added `$aiQuota`
</details>

## March

- Fixed the bot sometimes duplicating its answer

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">1</span></summary>

- Fixed `$onlyForIDs[]` not working correctly on big nodes
</details>

</details>

# 2023

## June

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">13</span></summary>

- Fixed custom images not always being displayed
- Allowed for empty string values in `$jsonSetString[]`
- Added `$jsonArraySort[]`
- Added `$jsonArrayReverse[]`
- JSON Array function now can interact with JSON root
- Emoji argument now allows for emoji aliases
- Added `$nodeVersion[]`
- Added `$removeEmoji[]`
- Added `$addMessageReactions[]`
- Fixed `$nickname[]` to work with the new Discord username system
- Added `$displayName[]`
- Added `$userBadges[]`
- Added `$userBannerColor[]`
</details>

<details><summary>Previous Updates</summary>

## May

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">1</span></summary>

- Fixed `$min[]` and `$max[]` not working with floats
</details>

## April

- Fixed caching timeout information

## March

<details class="changelog-disclosure">
<summary><span class="changelog-title">Callbacks</span><span class="changelog-count">1</span></summary>

- Fixed callbacks not always getting detected
</details>

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">5</span></summary>

- Fixed JSON functions inability to correctly return an object
- Fixed `$jsonArrayPop[]` and `$jsonArrayShift[]` only working once on an array
- Fixed a bug where `$jsonArrayPop[]` and `$jsonArrayShift[]` would stop execution when trying to operate on an empty array
- Fixed `$round[]` adding trailing zeros
- Added `$removeAllComponents`
</details>

## February

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">5</span></summary>

- Fixed caching issues for leaderboards
- Added `$jsonArrayShift[]`
- Added `$jsonArrayUnshift[]`
- Added `$jsonArrayPop[]`
- Added `$jsonJoinArray[]`
</details>

## January

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">25</span></summary>

- Added `$jsonParse[]`
- Added `$jsonClear`
- Added `$jsonStringify`
- Added `$jsonPretty[]`
- Added `$json[]`
- Added `$jsonExists[]`
- Added `$jsonSet[]`
- Added `$jsonArray[]`
- Added `$jsonArrayAppend[]`
- Added `$jsonArrayCount[]`
- Added `$jsonUnset[]`
- Added `$disableInnerSpaceRemoval`
- Fixed big numbers not working in leaderboard functions
- Added Emoji argument type
- Added `$isTicket[]`
- Added `$userBanner[]`
- Added `$randomGuildID`
- Added `$randomRoleID[]`
- Added `$randomCategoryID[]`
- Added `$channelNames[]`
- Added `$categoryChannels[]`
- Fixed `$allowUserMentions[]` not working on slash commands
- Fixed `$addTextInput[]` not working with empty values
- Added `$jsonSetString[]`
- Added `$jsonArrayIndex[]`
</details>

</details>

# 2022

## December

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">6</span></summary>

- Added limit on input numbers to 2<sup>128</sup> on the basic math functions
- Fixed BDScript 2 having problems with handling unicode characters
- Fixed `$stop` causing undefined behaviour
- Added `$getBanReason[]`
- Fixed caching issues for the text splitting functions
- Fixed issues with custom images
</details>

<details><summary>Previous Updates</summary>

## November

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">9</span></summary>

- Deprecated `$userJoinedDiscord[]` in favor of `$creationDate[]`
- Added `Format` argument to `$creationDate[]`
- Added `$editSplitText[]`
- Added `$serverEmojis[]`
- Added `$setChannelVar[]`
- Added `$getChannelVar[]`
- Added `$resetChannelVar[]`
- Added `channel` option to `$variablesCount[]`
- Fixed BDScript 2's escaping not working in some cases
</details>

## October

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">17</span></summary>

- Added `$publishMessage[]`
- Made `$useChannel[]` work with message components
- Added `$channelPosition[]`
- Added `$categoryID`
- Added `$varExists[]`
- Added `$boostCount`
- Added `$categoryCount`
- Added `$isTimedOut[]`
- Added `stage` and `forum` channel types to `$createChannel[]`
- Added `stage`, `announcement`, and `forum` channel types to `$channelType[]`
- `$enableDecimals[]` now works with `$calculate[]`
- Added `$getCustomStatus[]`
- Added `$httpStatus`
- Added `$httpGetHeader[]`
- Added `$botOwnerID`
- Added `$repliedMessageID`
- Added `$parentID`
</details>

- Fixed the guild list fetching issue

## September

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">9</span></summary>

- Added `channelID` field to `$awaitFunc[]`
- Added `$trimContent`
- Added `$slashID`
- Added `globaluser` option to `$variablesCount[]`
- Added support for big numbers in the math functions
- Fixed `$checkUserPerms[]` ignoring channel permissions
- Fixed `$addReactions[]` not working on slash commands
- Fixed `Ticket number` argument not working in `$newTicket[]`
- Fixed `$httpAddHeader[]`
</details>

- Fixed fetching guilds not always working in the app
- Fixed slash command reordering
- Added intent autodetection
- Added new text tutorial
- Fixed attachments not working in slash commands

<details class="changelog-disclosure">
<summary><span class="changelog-title">Callbacks</span><span class="changelog-count">1</span></summary>

- Fixed some callbacks not being detected as callbacks
</details>

## August

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">12</span></summary>

- Added `$scriptLanguage`
- Fixed `$stop` breaking `$if[]`
- Renamed `$customImage[]` argument to `Custom image tag`
- Added `$hypesquad[]`
- Added `$dmChannelID[]`
- Fixed `$registerGuildCommands[]` removing previously registered commands
- Fixed `$reply` not working in DMs
- Made it possible to return milliseconds and nanoseconds in `$getTimestamp[]`
- Fixed `$addTextInput[]` not verifying max length
- Fixed `$url[]` returning an error when no input was provided
- Added `$userServerAvatar[]`
- Fixed `$cropText[]` not supporting unicode
</details>

- Fixed the app's max choices limit
- Not putting required slash command options on top no longer breaks the commands

## July

- Added hex to the color picker
- App now sends notification when bot hosting is expired
- Fixed verification of slash command names

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">5</span></summary>

- Fixed `$executionTime` not working inside embed fields
- Added `$sendNotification[]` for premium bots
- Made it possible to use only one option in a select menu
- Fixed `$editChannelPerms[]`
- Fixed `$sort` not working with `-1` as return amount
</details>

## June

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">4</span></summary>

- Fixed `$onlyBotChannelPerms[]`
- Fixed description verification in `$addSelectMenuOption[]` and `$editSelectMenuOption[]`
- Updated limits of select menu options
- Fixed updating components which are refering to `$messageID`
</details>

## May

- Fixed token issues
- Fixed disappearing slash command options
- Fixed black screen after bot creation
- Fixed in-app tutorial

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">5</span></summary>

- `AllowedMentions` field is now used in `$channelSendMessage[]`, `$sendEmbedMessage[]` and `$sendMessage[]`
- Fixed escaping response in interactions
- Fixed cooldown error messages
- Fixed empty values in variables not getting saved
- Fixed userID being ignored when guildID is passed to `$getUserVar[]`
</details>

## April

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">1</span></summary>

- Added `"return ID of the ticket message"` argument to `$newTicket[]`
</details>

- Fixed disappearing slash commands from the app's state

## March

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">5</span></summary>

- Added `$toTitleCase[]`
- Fixed `$suppressErrors[]` and `$embedSuppressErrors[]` getting ignored by components errors
- Fixed updating some components
- Added `$registerGuildCommands[]`
- Added `$unregisterGuildCommands[]`
</details>

- Fixed invite permission calculator

<details class="changelog-disclosure">
<summary><span class="changelog-title">Callbacks</span><span class="changelog-count">1</span></summary>

- Added `/callback_list`, `/callback_tag_list`, and `/callback/:callback_tag` endpoints to public BDFD API
</details>

## February

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">11</span></summary>

- `$httpResult[]` can return JSON now
- Fixed `$httpResult[]` not working with multiple requests
- Fixed custom images not working after saving a command
- Made it possible to escape `\` by using `\\`
- Removed user permission check for `$ban[]`, `$banID[]`, `$unban[]` and `$unbanID[]`
- Added `$newModal[]`
- Added `$addTextInput[]`
- Added `$input[]`
- Deprecated `$channelIDFromName[]`, use `$channelID[]` instead
- Added `$onlyForCategories[]`
- Fixed `$modifyChannelPerms[]` ignoring last permission
</details>

- Saving a command in the webapp no longer restarts the bots
- Optimized slash commands resynchronization

<details class="changelog-disclosure">
<summary><span class="changelog-title">Callbacks</span><span class="changelog-count">4</span></summary>

- Added `$onAutoComplete[]` callback
- Added `$autoCompleteOptionName`
- Added `$autoCompleteOptionValue`
- Added `$appendOptionSuggestion[]`
</details>

## January

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">9</span></summary>

- Added `$unescape[]`
- Added a neutral permission (`/<perm>`) to `$modifyChannelPerms[]`
- Added `$editChannelPerms[]` (replacement for the deprecated `$modifyChannelPerms[]`)
- Added `$roleGrant[]` (replacement for the deprecated `$giveRole[]` and `$takeRole[]`)
- Fixed component functions inside `$async[]` scope
- Increased the limit of http functions in one command to `5`
- Fixed `$userPerms[]`
- Fixed some bugs regarding math commands
- Added `$serverDescription[]`
</details>

- Added stop bot button in the app
- Added restart bot button in the app
- Added public BDFD API

</details>

# 2021

## December

- Saving a command no longer causes the bot to restart
- Fixed the issue with some bots not starting with invalid intents enabled
- Fixed the role cache
- Slash command's option description is now required
- Added sharding
- Improved interaction handling
- Fixed getting invites
- Added debug information inside the app for translators
- Added missing permissions
- Fixed unintentional server restarts

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">9</span></summary>

- Fixed `$noMentionMessage[]` in BDScript 2
- Added `$timeout[]` and `$untimeout[]`
- `$mute[]` and `$unmute[]` has been marked as deprecated
- Added `guildID` argument to `$getUserVar[]` and `$setUserVar[]`
- Added `$shardID[]`
- Fixed `$serverNames`
- Added `%` *(modulo)* to `$calculate[]`
- Fixed removing custom images
- The last argument in `$replaceText[]` is now optional
</details>

<details class="changelog-disclosure">
<summary><span class="changelog-title">Callbacks</span><span class="changelog-count">1</span></summary>

- Added `$defer`
</details>

<details><summary>Previous Updates</summary>

## November

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">13</span></summary>

- Added `$reply[]`
- Added `$trimSpace[]`
- Added `$url[]`
- Added `$botCommands[]`
- Added `$unpinMessage[]`
- Added `$pinMessage[]`
- Fixed `$isUserDMEnabled[]` not returning false in some cases
- `$addReactions[]` now works in slash commands
- `$dm[]` now can dm to more than one mention and can be used multiple times
- `$dm` now can be used with `$dm[]`
- `$random[]` now can use decimals
- Added `$'randomChannelID` (BDScript Unstable only)
- Fixed `$textSplit[]` removing space
</details>

- Upgraded the database
- Sped up the node starting time

## October

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">13</span></summary>

- Added `$deleteMessage[]`
- Added `$hostingExpireTime[]`
- Added timestamp option to `$premiumExpireTime`
- Fixed `$isUserDMEnabled[]`
- Fixed `image` parameter in `$sendEmbedMessage[]` and `$webhookSend[]`
- Fixed caching issue for `$serverIcon`
- Made it possible to use empty labels in the buttons
- Added `$getTextSplitIndex[]`
- Added `$serverChannelExists[]`
- Fixed `$changeUsername[]` and `$changeUsernameWithID[]` not working on the current bot
- Made `$ephemeral` work with the buttons
- Fixed global variables not getting saved
- Fixed `$deletecommand` not getting catched by `$try` block
</details>

- New UI
- Added search bar in the variables section
- Made it possible to use `https://youtu.be/` URL in the streaming statuses
- Made it possible to open function's wiki article from the functions list

## September

- Updated ToS

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">11</span></summary>

- Fixed `$executionTime` not working in embeds
- Added `$botNode`
- Added `$isBanned[]`
- Fixed a problem with `$charCount[]` having problems with unicode
- Added `$channelType[]`
- Added `$async[]` block function and `$endasync`
- Added `$await[]`
- Added `$sort[]`
- Added `$userPerms[]`
- Added `$serverNames[]`
- Improved variables lookup time
</details>

## August

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">27</span></summary>

- Added `$webhookTitle[]`
- Added `$webhookDescription[]`
- Added `$webhookFooter[]`
- Added `$webhookContent[]`
- Added `$webhookUsername[]`
- Added `$webhookAvatarURL[]`
- Added `$webhookCreate[]`
- Removed permission check from `$deleteChannelsByName[]`
- Removed permission check from `$deleteChannels[]`
- Removed permission check from `$createChannel[]`
- Added `$startThread[]`
- Added `$webhookColor[]`
- Fixed optional field in `$getServerVar[]`
- Fixed floating points in `$onlyIf[]` conditions
- Added `$webhookDelete[]`
- Added `$webhookSend[]`
- Removed permission check from `$modifyChannelPerms[]`
- Added `$editThread[]`
- Added `$threadAddMember[]`
- Added `$threadRemoveMember[]`
- Added `$getEmbedData[]`
- Made it possible to use block functions (`$if[]`, `$try`, etc.) inside function arguments in BDScript 2
- Fixed preprocessor failures in some corner cases in BDScript 2
- Fixed a bug with block-functions adding extra new line in BDScript 2
- Fixed and optimised `$setVar[]`
- Added `$sendEmbedMessage[]`
- Fixed condition parsing in `$if[]` for the normal BDScript and BDScript Unstable (BDScript 2 didn't have any issues)
</details>

- Fixed the issue with bots not working in threads
- Made command saving faster

<details class="changelog-disclosure">
<summary><span class="changelog-title">Callbacks</span><span class="changelog-count">4</span></summary>

- Made it possible to use multiple `$onInteraction[]`s
- Added `$onInteraction` callback (without `[]`)
- Added `$customID`
- Made it possible to use different scripting languages in callbacks
</details>

## July

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">29</span></summary>

- Added `$getTimestamp`
- Added support for decimals in the math functions
- Added `$newSelectMenu[]`
- Added `$addSelectMenuOption[]`
- Added `$editSelectMenu[]`
- Added `$editSelectMenuOption[]`
- Added `$removeComponent[]`
- Added `$calculate[]`
- Added `$round[]`
- Added `$enableDecimals[]`
- Added `$nickname`
- Added row and column information in BDScript 2 errors
- Fixed an issue with BDScript 2 not requiring `]`
- Adjusted the optimizer in BDScript 2
- Added `$onlyForRoleIDs[]`
- Added `$getCooldown[]`
- Fixed problems with `]` in some functions
- Fixed component functions inside `$eval[]` function
- Fixed minor bugs inside BDScript 2 parser
- Fixed author ID not showing up in `$mentioned[..;yes]`
- Fixed `$serverNames` which removed two last characters
- Fixed `$addTimestamp[]` when used for multiple embeds
- Added limits for the `$round[]` function *(max decimal place)*
- Added `$and[]`
- Added `$or[]`
- Added `$allowRoleMentions[]`
- Added `$allowUserMentions[]`
- Added `$guildExists[]`
- Fixed `$serverVerificationLvl`
</details>

## June

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">22</span></summary>

- Fixed `$sendMessage[]` not working in normal BDScript
- Fixed `$checkUserPerms[]`
- Added BDScript 2 script language
- Added to BDScript 2:
   - `$try`, `$catch` and `$error`
   - `$eval[]`
   - `$optOff[]`
   - `$stop[]`
   - `$var[]`
- Fixed `$lowestRole` and `$highestRole`
- Added `$isBoolean[]`
- Made it possible to add 5 buttons per row
- Added optional field `return type` to `$getLeaderboardValue[]`
- Added `$deleteRole[]`
- Added `$ephemeral`
- Added `$elseif[]` to BDScript 2
- Fixed URL in buttons
- Fixed buttons in DMs
- Fixed problems with custom prefixes
- Added `$getUserStatus[]`
- Added `$min[]`
- Added `$max[]`
- Fixed `$customEmoji[]`
- Made it possible to edit embeds in `$editMessage[]`
- Added support for multiple embeds
- Added `$httpAddHeader[]`
- Added `$httpRemoveHeader[]`
</details>

- Added customizable code highlighting

## May

<details class="changelog-disclosure">
<summary><span class="changelog-title">Callbacks</span><span class="changelog-count">2</span></summary>

- Fixed a bug which allowed executing certain types of callbacks as normal commands
- Added `$onInteraction[]` callback
</details>

- Fixed member caching issue
- Fixed caching bots
- Fixed changing tokens in the webapp
- Fixed some issues with slash commands

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">5</span></summary>

- Fixed `$isUserDMEnabled[]`
- Added `$addButton[]`
- Added `$editButton[]`
- Added `$removeButtons` and `$removeButtons[]`
- Added `$c[]`
</details>

## April

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">3</span></summary>

- Added `$httpGet[]`, `$httpPost[]`, `$httpPut[]`, `$httpDelete[]` and `$httpPatch[]`
- Added `$httpResult[]`
- Made command execution faster
</details>

- Improved overall caching

## March

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">16</span></summary>

- Added `$cropText[]`
- Added `userID` field to `$awaitFunc[]`
- Added `$removeLinks[]`
- Made returning authorID optional in `$findUser[]`
- Added `$slowmode[]`
- Added `$checkUserPerms[]`
- Added `$isNSFW[]`
- Fixed setting NSFW in `$modifyChannel[]`
- Fixed `$userJoined[]` and `$userJoinedDiscord[]`
- Added `$editMessage[]`
- Added `$slashCommandsCount`
- Added `$botID`
- Added more permissions:
   - `AttachFiles`
   - `TTS`
   - `ManageWebhooks`
   - `EmbedLinks`
   - `ExternalEmojis`
- Added `$serverCooldown[]`
- Fixed some issues with `[` and `]`
- Fixed problems with slash commands and cooldowns
</details>

- Fixed removing normal commands and slash commands
- Fixed caching for new members.
- Fixed an issue with not expiring app bans

## February

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">7</span></summary>

- Added `$sendMessage[]`
- Added `$reply`
- Fixed mentions in `$findChannel[]`
- Improved performance in the command interpreter
- Added `$isSlash`
- Added new optional field to `$message[]`
- Fixed semicolons in `$channelSendMessage[]`
</details>

- Added slash commands
- Optimized reaction handlers

## January

- Fixed a problem with statuses not showing up
- Fixed an issue with mentions not working
- Fixed loading bots from database
- Fixed issues with streaming status

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">8</span></summary>

- Increased duration to 40 minutes for `$deleteIn[]`, `$editIn[]`, `$editEmbedIn[]`, `$replyIn[]`
- Added if statements (`$if[]`, `$else`, `$endif`)
- GuildID is now returned instead of `everyone` in `$lowestRole[]` and `$highestRole[]`
- Space commands have been removed (you can still use `$alwaysReply`)
- Added `$channelTopic[]`
- Fixed the issue with tags/discriminators not working for `$userID[]` and `$findUser[]`
- Added `$findChannel[]` and `$channelExists[]`
- Added `$userJoined[]` and `$userJoinedDiscord[]`
</details>

</details>

# 2020

## December

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">6</span></summary>

- Timezones in `$time[]` has been fixed
- Added `$botLeave[]`
- Fix for `$getLeaderboardValue[]`
- Added `userID` option to `$resetUserVar`
- Added `serverID` option to `$serverOwner`
- Added `$premiumExpireTime`
</details>

- Updated Discord API version
- Added Competing presence

<details><summary>Previous Updates</summary>

## November

- Fixed disappearing bot status
- Improved caching
- Awaited commands are now available for everyone
- Fixed problems with DMs

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">5</span></summary>

- Fixed `$serverCount` in bot status
- Functions that require privileged intents are now marked accordingly
- Added `$getLeaderboardValue[]`
- Added `$awaitReactions[]`
- Added awaited reactions
</details>

## October

- Optimized memory usage
- Added member and presence intents
- Fixed reconnecting bots to gateway

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">9</span></summary>

- Added `$editEmbedIn[]`
- Added `serverID` field to server variables
- Allowed using awaited functions in awaited commands
- Fixed leaderboards
- Fixed `$randomMention`, `$randomUser` and `$randomUserID`
- Added `$awaitReactions[]` for premium bots
- Added `$usedEmoji`
- `$deletecommand` sends an error now
- Fixed `$serverVerificationLvl` not working on very high verification servers
</details>

## September

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">4</span></summary>

- Added `$ignoreTriggerCase` for premium bots
- `$findUser[]` & `$findRole[]` are no longer case sensitive
- `$findUser[]` returns authorID if no user found
- Fixed weird brackets in embeds
</details>

- Fixed caching guilds
- Added awaited commands for premium bots
- Added trigger list in the app

## August

- Migrated to the new infrastructure (new database and API)
- Premium released

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">8</span></summary>

- Fixed `$isMentionable[]`
- Fixed `$isHoisted[]`
- Added `$removeSplitTextElement[]`
- `$userAvatar[]` no longer stops code execution
- Fixed `$argCount[]`
- Added `$findUser[]`
- Added `$findRole[]`
- Added `$disableSpecialEscaping`
</details>

## July

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">7</span></summary>

- Renamed `$splitText[]` to `$getSplitText[]` to avoid confusion _(`$splitText[]` still works)_
- Added `$joinSplitText[]`
- Added `$getInviteInfo[]`
- Added `$guildID[]`
- Fixed `$numberSeparator[]` in the bot's status
- `$roleID[]` and `$channelID[]` no longer stop code execution
- Added `$getTextSplitLength`
</details>

<details class="changelog-disclosure">
<summary><span class="changelog-title">Callbacks</span><span class="changelog-count">1</span></summary>

- Enabled BDScript Unstable for callbacks
</details>

## June

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">3</span></summary>

- Fixed `$getReactions[]` in BDScript Unstable
- Fixed bracket escaping for some commands in BDScript Unstable
- Fixed `$modifyChannel[]` (random slowmodes added on channels)
</details>

## May

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">3</span></summary>

- Fixed `$onlyBotPerms[]`
- Added `$botListDescription[]` and `$botListHide`
- Fixed brackets issue in `$serverNames`
</details>

- Bot Designer List Open Beta
- Other bug fixing for Bot Designer and Bot Designer List

## April

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">8</span></summary>

- Fixed `$serverIcon`
- Added `$changeCooldownTime[]`
- Fixed `$addField[]`
- Added error message in `$getServerVar[]` when provided variable does not exist
- Fixed `$userID[]` to not stop code execution, if user is not found
- Added `$botLeave`
- Removed permission check from `$clear` command.
- Fixed `$isAdmin[]`
</details>

<details class="changelog-disclosure">
<summary><span class="changelog-title">Callbacks</span><span class="changelog-count">1</span></summary>

- Disabled `$randomUserID`, `$'randomUserID`, `$deleteIn` and `$dm` in `$onMessageDelete`
</details>

## March

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">18</span></summary>

- Added `$getReactions[]` and `$userReacted[]`
- New command interpreter
- Added to new parser:
    - `$'random[]` and `$'random`
    - `$'randomText[]`
    - `$'randomUser`
    - `$'randomMention`
    - `$'randomUserID`
    - `$'randomString[]`
- Fixed brackets in `$getMessage[]`
- Changed behaviour of `$onlyPerms[]` command
- Added `$charCount[]`
- Added `$clearReactions[]`
- Added new options to `$getMessage[]`
- Fixed adding slowmode when using `$modifyChannel[]`
- Added `$checkContains[]`
- Added `$addEmoji[]`
- Fixed the bug with `$` command prefix and `$noMentionMessage`
- Added `$unbanID[]`
- Added `$hasRole[]`
- Optimized the leaderboard commands
- Fixed permissions in some commands
- Fixed `$onlyPerms[]`
- Fixed the bug with `$` command prefix and `$message`
</details>

## February

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">25</span></summary>

- Fixed errors in `$addField`
- Added `$serverRegion`
- Added `$serverOwner`
- Added `$emoteCount`
- Added `$isMentionable[]`
- Added `$isHoisted[]`
- Added `$serverIcon[]`
- Fixed suppressing errors in some variable commands
- Fixed bug with `$replaceText[]` inside `$description`
- Added `$isValidHex[]`
- Added `$isAdmin[]`
- `$userID[]` does not require discriminator now
- Added `$serverVerificationLvl`
- Fixed stopping command when `$changeUsernameWithID[]` or `$changeUsername[]` throws an exception
- Added `$modifyRolePerms[]`
- Added `$isUserDMEnabled[]`
- Added new option to `$mentioned[]`
- When `userID` is not provided in `$discriminator[]`, the author's ID will be used
- Added `$argCount[]`
- Added `$roleExists[]` and `$roleExists[]`
- Added `$varExistError[]`
- Removed permissions check for `$kick[]` function
- Fixed brackets issue in `$message` and `$noMentionMessage`
- Fixed `$globalUserLeaderboard[]`
- `$repeatMessage[]` won't send an error when there is `0` provided
</details>

## January

- Final premium preparations
- Space commands for premium bots
- iOS release
- Fixed problems with timezones
- Improved servers response time by over 10x

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDJS</span><span class="changelog-count">1</span></summary>

- Added `sendChannelMessage()` to JS
</details>

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">21</span></summary>

- Added `$isNumber[]`
- Better description for` $replaceText[]`
- Removed `#` from `$getRoleColor[]`
- Added possibility of adding custom error message to `$suppressErrors[]`
- Added `$embedSuppressErrors[]`
- Added `$getServerVar[]` in command's name for premium bots
- Added custom separators to `$numberSeparator[]`
- Fixed issue with `+` and `-` in `$numberSeparator[]`
- Added `$isBot[]`
- Added `userID` option to `$takeRole[]`
- `@everyone` role shows up now when it's a highest/lowest role in `$highestRole/$lowestRole`
- `@everyone` role now works in `$rolePosition[]`
- Added multi-line support for `$replaceText[]`
- Fixed no errors in `$roleID[]`
- Added `$toUppercase[]` and `$toLowercase[]`
- Added `roleID` and `userID` to `$modifyChannelPerms[]`
- Added `$authorOfMessage[]`
- Added `$userID[]`
- Fixed issues with `$setServerVar[]` and `$setUserVar[]`
- Added multi-line support for `$textSplit[]`
- Fixed brackets in `$username`
</details>

</details>

# 2019

## December

- Fixed high ping issues
- Fixed whole bunch of other issues
- Created status website <https://status.botdesignerdiscord.com>
- Web version of *Bot Designer for Discord* has been moved to new address <https://botdesignerdiscord.com>
- Fixed some issues in web version
- Preparations for premium points

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDJS</span><span class="changelog-count">1</span></summary>

- Added to JS:
    - authorId,
    - channelId,
    - userMentions,
    - roleMentions,
    - unban(),
    - takeRole(),
    - giveRole(),
    - channelTyping(),
    - createChannel(),
    - removeChannel(),
    - unpinMessage(),
    - banWithReason(),
    - kickWithReason(),
    - removeRole(),
    - createRole()
</details>

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">1</span></summary>

- Fixed `$banID[]`
</details>

<details><summary>Previous Updates</summary>

## November

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDScript functions</span><span class="changelog-count">1</span></summary>

- Added `$rolePosition[]`
</details>

- Released translation strings to volunteers
- Released new stable version

<details class="changelog-disclosure">
<summary><span class="changelog-title">BDJS</span><span class="changelog-count">1</span></summary>

- Added `kick()` and `ban()` to JS
</details>

</details>

```admonish abstract title="Flowchart Changelog"
If you want to see the BDScript changelog, [click here](./FLOWCHART_CHANGELOG.md).
```

```admonish tip
If you want to access this changelog externally, we have a [JSON version](https://raw.githubusercontent.com/NilPointer-Software/bdfd-wiki/dev/external/CHANGELOG.json) of the changelog to which you can send a GET request and work with a JSON document further.
```



