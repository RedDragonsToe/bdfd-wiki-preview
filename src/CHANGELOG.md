# Changelog

<style>
.editPage {
  visibility: hidden;
}

.changelog-index {
  color: var(--text-secondary);
  margin: 0 0 1.5rem;
}

.changelog-index > summary,
.changelog-index-year > summary {
  cursor: pointer;
  list-style: none;
}

.changelog-index > summary::-webkit-details-marker,
.changelog-index-year > summary::-webkit-details-marker {
  display: none;
}

.changelog-index > summary {
  align-items: center;
  border: 1px solid color-mix(in srgb, var(--link-color) 20%, transparent);
  border-radius: 6px;
  color: var(--text-secondary);
  display: flex;
  font-size: 1.1em;
  font-weight: 600;
  padding: 0.45em 0.65em;
}

.changelog-index > summary::before,
.changelog-index-year > summary::before {
  border-bottom: 1.5px solid var(--link-color);
  border-right: 1.5px solid var(--link-color);
  content: "";
  flex: 0 0 7px;
  height: 7px;
  margin-right: 0.6em;
  transform: rotate(-45deg);
  transition: transform 120ms ease-out;
  width: 7px;
}

.changelog-index[open] > summary::before,
.changelog-index-year[open] > summary::before {
  transform: rotate(45deg);
}

.changelog-index > nav {
  background: var(--card-bg);
  border: 1px solid color-mix(in srgb, var(--link-color) 18%, transparent);
  border-radius: 8px;
  margin-top: 0.4em;
  max-height: 60vh;
  overflow-y: auto;
  padding: 0.45em;
}

.changelog-index-years,
.changelog-index-year > ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

.changelog-index-years > li + li {
  margin-top: 0.15em;
}

.changelog-index-year > summary {
  border-radius: 4px;
  color: var(--text-secondary);
  font-size: 1.1em;
  padding: 0.35em 0.45em;
}

.changelog-index-year[open] > summary,
.changelog-index-year > summary:hover {
  background: color-mix(in srgb, var(--link-color) 8%, var(--card-bg));
  color: var(--text-primary);
}

.changelog-index-year > ul {
  padding: 0.1em 0 0.45em 1.1em;
}

.changelog-index-year a {
  border-radius: 4px;
  color: var(--text-secondary);
  display: block;
  font-size: 1em;
  line-height: 1.4;
  padding: 0.2em 0.35em;
  text-decoration: none;
}

.changelog-index-year a:hover {
  background: color-mix(in srgb, var(--link-color) 10%, var(--card-bg));
  color: var(--link-color);
}

.changelog-index a:focus-visible,
.changelog-index summary:focus-visible {
  outline: 2px solid var(--link-color);
  outline-offset: 2px;
}

@media (min-width: 1600px) {
  .changelog-index {
    background: var(--card-bg);
    border: 1px solid color-mix(in srgb, var(--link-color) 18%, transparent);
    border-radius: 8px;
    margin: 0;
    max-height: calc(100vh - 112px);
    overflow-y: auto;
    padding: 0.45em;
    position: fixed;
    left: calc(50% + 552px);
    right: auto;
    top: 88px;
    width: min(240px, calc(50vw - 591px));
    z-index: 20;
  }

  .changelog-index > summary {
    border: 0;
    border-radius: 4px;
    padding: 0.35em 0.45em 0.55em;
  }

  .changelog-index > nav {
    border: 0;
    margin-top: 0;
    max-height: none;
    overflow: visible;
    padding: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .changelog-index > summary::before,
  .changelog-index-year > summary::before {
    transition: none;
  }
}

.changelog-explorer {
  --changelog-accent: var(--link-color);
  border-block: 1px solid color-mix(in srgb, var(--link-color) 20%, transparent);
  margin: 0 0 3rem;
  padding: 1.25rem 0 1.5rem;
}

.changelog-explorer [hidden] {
  display: none !important;
}

main [hidden] {
  display: none !important;
}

.changelog-archive > summary {
  display: none;
}

.changelog-month-content {
  margin-bottom: 2.5rem;
}

.changelog-month-content > h2 {
  scroll-margin-top: 1.5rem;
}

.changelog-explorer-heading {
  margin-bottom: 0.75rem;
}

.changelog-explorer-heading h2 {
  color: var(--text-primary);
  font-size: clamp(1.35rem, 2.4vw, 1.7rem);
  line-height: 1.2;
  margin: 0 0 0.3em;
}

.changelog-explorer-heading p {
  color: var(--text-secondary);
  font-size: 0.95em;
  margin: 0;
  max-width: 46ch;
}

.changelog-explorer-stage {
  margin-top: 0.8rem;
}

.changelog-year-field {
  align-items: start;
  display: grid;
  gap: 1rem 0.75rem;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding: 0.75rem 0 0.6rem;
}

.changelog-year-link {
  align-items: center;
  appearance: none;
  background: transparent;
  border: 0;
  border-radius: 8px;
  color: var(--changelog-accent);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  font: inherit;
  font-size: 1.05rem;
  font-weight: 700;
  gap: 0.4rem;
  justify-self: center;
  min-width: 0;
  padding: 0.35rem 0.25rem;
  text-align: center;
  transition:
    background-color 180ms ease-out,
    transform 180ms ease-out;
  width: 100%;
}

.changelog-year-link:hover,
.changelog-year-link:focus-visible {
  background: color-mix(in srgb, var(--changelog-accent) 7%, transparent);
  transform: translateY(-2px);
}

.changelog-year-label {
  color: inherit;
  line-height: 1.2;
}

.changelog-year-link > .changelog-folder-mark {
  margin-block: -4px 4px;
}

.changelog-folder-mark {
  --folder-size: 7.5rem;
  aspect-ratio: 1.2;
  display: block;
  filter: drop-shadow(0 10px 12px rgb(0 0 0 / 28%));
  position: relative;
  transition: filter 180ms ease-out;
  width: var(--folder-size);
}

.changelog-folder-shell {
  animation: changelog-folder-float 6.5s ease-in-out infinite;
  animation-delay: var(--folder-delay, 0s);
  inset: 0;
  position: absolute;
  transform: rotateY(-12deg) rotateX(7deg);
  transform-style: preserve-3d;
}

.changelog-folder-depth,
.changelog-folder-body {
  clip-path: polygon(0 12%, 35% 12%, 47% 28%, 100% 28%, 100% 92%, 94% 100%, 5% 100%, 0 92%);
  inset: 0;
  position: absolute;
}

.changelog-folder-depth {
  background: color-mix(in srgb, var(--changelog-accent) 43%, #1b1728);
  transform: translate3d(6px, 8px, -8px);
}

.changelog-folder-body {
  background: color-mix(in srgb, var(--changelog-accent) 82%, #241d34);
  transform: translateZ(0);
}

.changelog-folder-pages {
  inset: 0;
  pointer-events: none;
  position: absolute;
  transform-style: preserve-3d;
}

.changelog-folder-page {
  background: #eeeaf6;
  border-radius: 4px 4px 0 0;
  bottom: 48%;
  left: calc(9% + var(--page-offset));
  position: absolute;
  right: calc(9% - var(--page-offset));
  top: calc(-8% + 4px);
  transform: translateZ(calc(2px + var(--page-order) * 0.6px));
  box-shadow: 0 -1px 2px rgb(0 0 0 / 10%);
}

.changelog-folder-page:nth-child(even) {
  background: #d8d2e5;
}

.changelog-folder-face {
  align-items: center;
  background: color-mix(in srgb, var(--changelog-accent) 90%, #211a31);
  border-radius: 6px 6px 9px 9px;
  display: flex;
  inset: 34% 1% 2%;
  justify-content: center;
  position: absolute;
  transform: translateZ(5px);
}

.changelog-folder-glyph {
  display: block;
  height: auto;
  width: 72%;
}

.changelog-year-link:hover .changelog-folder-mark,
.changelog-year-link:focus-visible .changelog-folder-mark {
  filter: drop-shadow(0 12px 14px rgb(0 0 0 / 34%));
}

.changelog-year-link:focus-visible,
.changelog-month-link:focus-visible,
.changelog-years-back:focus-visible {
  outline: 2px solid var(--link-color);
  outline-offset: 4px;
}

.changelog-year-detail:not([hidden]) {
  align-items: start;
  display: grid;
  gap: 0.8rem;
  grid-template-columns: 7.5rem minmax(0, 1fr);
}

.changelog-year-anchor {
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  justify-content: center;
  padding-top: 0.25rem;
}

.changelog-year-anchor .changelog-folder-mark {
  --folder-size: 5.5rem;
}

.changelog-selected-year {
  color: var(--changelog-accent);
  font-size: 1.05em;
  font-weight: 700;
}

.changelog-month-panel {
  background: color-mix(in srgb, var(--changelog-accent) 5%, var(--card-bg));
  border: 1px solid color-mix(in srgb, var(--changelog-accent) 24%, transparent);
  border-radius: 10px;
  box-shadow: 0 10px 24px rgb(0 0 0 / 18%);
  min-width: 0;
  padding: 0.9rem;
  position: relative;
}

.changelog-month-panel::before {
  background: color-mix(in srgb, var(--changelog-accent) 58%, transparent);
  content: "";
  height: 1px;
  left: -0.85rem;
  position: absolute;
  top: 2.2rem;
  width: 0.85rem;
}

.changelog-month-heading {
  align-items: start;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
}

.changelog-month-heading h3 {
  color: var(--text-primary);
  font-size: 1.1em;
  line-height: 1.25;
  margin: 0;
}

.changelog-all-updates {
  color: var(--link-color);
  display: inline-block;
  font-size: 0.85em;
  margin-top: 0.25rem;
  text-underline-offset: 0.2em;
}

.changelog-years-back {
  align-items: center;
  background: transparent;
  border: 0;
  border-radius: 4px;
  color: var(--text-secondary);
  cursor: pointer;
  display: inline-flex;
  flex: 0 0 auto;
  font: inherit;
  font-size: 0.85em;
  gap: 0.35rem;
  padding: 0.25rem 0;
}

.changelog-years-back:hover {
  color: var(--text-primary);
}

.changelog-years-back svg {
  height: 0.9em;
  width: 0.9em;
}

.changelog-month-grid {
  display: grid;
  gap: 0.35rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin-top: 0.65rem;
}

.changelog-month-link {
  align-items: center;
  border-radius: 7px;
  color: var(--changelog-accent);
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  line-height: 1.4;
  min-width: 0;
  padding: 0.4rem 0.2rem;
  text-decoration: none;
  transition:
    background-color 160ms ease-out,
    transform 160ms ease-out;
}

.changelog-month-link .changelog-folder-mark {
  --folder-size: 7rem;
}

.changelog-month-link .changelog-folder-depth {
  transform: translateZ(-8px);
}

.changelog-month-link .changelog-folder-shell {
  animation: none;
}

.changelog-month-label {
  font-size: 0.9em;
  overflow-wrap: anywhere;
  text-align: center;
}

.changelog-month-link:hover,
.changelog-month-link[aria-current="location"] {
  background: color-mix(in srgb, var(--changelog-accent) 9%, transparent);
  color: var(--text-primary);
  transform: translateY(-1px);
}

.changelog-explorer ::selection {
  background: color-mix(in srgb, var(--link-color) 48%, var(--card-bg));
  color: var(--text-primary);
}

.changelog-explorer-status {
  clip: rect(0, 0, 0, 0);
  clip-path: inset(50%);
  height: 1px;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
  width: 1px;
}

@keyframes changelog-folder-float {
  0%, 100% {
    translate: 0 0;
  }
  50% {
    translate: 0 -5px;
  }
}

@media (max-width: 700px) {
  .changelog-year-field {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.85rem 0.5rem;
  }

  .changelog-month-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 520px) {
  .changelog-year-detail:not([hidden]) {
    gap: 0.5rem;
    grid-template-columns: 4.5rem minmax(0, 1fr);
  }

  .changelog-year-anchor .changelog-folder-mark {
    --folder-size: 4.5rem;
  }

  .changelog-month-panel {
    padding: 0.65rem;
  }

  .changelog-month-label {
    font-size: 0.82em;
  }

  .changelog-years-back {
    font-size: 0.78em;
  }

}

@media (prefers-reduced-motion: reduce) {
  .changelog-folder-shell {
    animation: none;
  }
}
</style>

<details class="changelog-index">
<summary>Browse updates</summary>
<nav aria-label="Changelog by year">
<ul class="changelog-index-years">
  <li>
    <details class="changelog-index-year" open>
      <summary>2026</summary>
      <ul>
        <li><a href="#2026">All updates</a></li>
        <li><a href="#december">December</a></li>
        <li><a href="#november">November</a></li>
        <li><a href="#october">October</a></li>
        <li><a href="#august">August</a></li>
        <li><a href="#july">July</a></li>
        <li><a href="#june">June</a></li>
        <li><a href="#april">April</a></li>
        <li><a href="#february">February</a></li>
        <li><a href="#january">January</a></li>
      </ul>
    </details>
  </li>
  <li>
    <details class="changelog-index-year">
      <summary>2025</summary>
      <ul>
        <li><a href="#2025">All updates</a></li>
        <li><a href="#december-1">December</a></li>
        <li><a href="#november-1">November</a></li>
        <li><a href="#october-1">October</a></li>
        <li><a href="#september">September</a></li>
        <li><a href="#july-1">July</a></li>
        <li><a href="#february-1">February</a></li>
        <li><a href="#january-1">January</a></li>
      </ul>
    </details>
  </li>
  <li>
    <details class="changelog-index-year">
      <summary>2024</summary>
      <ul>
        <li><a href="#2024">All updates</a></li>
        <li><a href="#august-1">August</a></li>
        <li><a href="#july-2">July</a></li>
        <li><a href="#june-1">June</a></li>
        <li><a href="#march">March</a></li>
      </ul>
    </details>
  </li>
  <li>
    <details class="changelog-index-year">
      <summary>2023</summary>
      <ul>
        <li><a href="#2023">All updates</a></li>
        <li><a href="#june-2">June</a></li>
        <li><a href="#may">May</a></li>
        <li><a href="#april-1">April</a></li>
        <li><a href="#march-1">March</a></li>
        <li><a href="#february-2">February</a></li>
        <li><a href="#january-2">January</a></li>
      </ul>
    </details>
  </li>
  <li>
    <details class="changelog-index-year">
      <summary>2022</summary>
      <ul>
        <li><a href="#2022">All updates</a></li>
        <li><a href="#december-2">December</a></li>
        <li><a href="#november-2">November</a></li>
        <li><a href="#october-2">October</a></li>
        <li><a href="#september-1">September</a></li>
        <li><a href="#august-2">August</a></li>
        <li><a href="#july-3">July</a></li>
        <li><a href="#june-3">June</a></li>
        <li><a href="#may-1">May</a></li>
        <li><a href="#april-2">April</a></li>
        <li><a href="#march-2">March</a></li>
        <li><a href="#february-3">February</a></li>
        <li><a href="#january-3">January</a></li>
      </ul>
    </details>
  </li>
  <li>
    <details class="changelog-index-year">
      <summary>2021</summary>
      <ul>
        <li><a href="#2021">All updates</a></li>
        <li><a href="#december-3">December</a></li>
        <li><a href="#november-3">November</a></li>
        <li><a href="#october-3">October</a></li>
        <li><a href="#september-2">September</a></li>
        <li><a href="#august-3">August</a></li>
        <li><a href="#july-4">July</a></li>
        <li><a href="#june-4">June</a></li>
        <li><a href="#may-2">May</a></li>
        <li><a href="#april-3">April</a></li>
        <li><a href="#march-3">March</a></li>
        <li><a href="#february-4">February</a></li>
        <li><a href="#january-4">January</a></li>
      </ul>
    </details>
  </li>
  <li>
    <details class="changelog-index-year">
      <summary>2020</summary>
      <ul>
        <li><a href="#2020">All updates</a></li>
        <li><a href="#december-4">December</a></li>
        <li><a href="#november-4">November</a></li>
        <li><a href="#october-4">October</a></li>
        <li><a href="#september-3">September</a></li>
        <li><a href="#august-4">August</a></li>
        <li><a href="#july-5">July</a></li>
        <li><a href="#june-5">June</a></li>
        <li><a href="#may-3">May</a></li>
        <li><a href="#april-4">April</a></li>
        <li><a href="#march-4">March</a></li>
        <li><a href="#february-5">February</a></li>
        <li><a href="#january-5">January</a></li>
      </ul>
    </details>
  </li>
  <li>
    <details class="changelog-index-year">
      <summary>2019</summary>
      <ul>
        <li><a href="#2019">All updates</a></li>
        <li><a href="#december-5">December</a></li>
        <li><a href="#november-5">November</a></li>
      </ul>
    </details>
  </li>
</ul>
</nav>
</details>
<script src="./theme/changelog-index.js?v=recent-wikis-bottom-20261209" defer></script>

<details class="changelog-disclosure changelog-recent-wikis">
<summary><span class="changelog-title">Recently added wikis</span><span class="changelog-count">74 functions</span></summary>

<p>These wiki pages were added in December 2026 for functions that already existed in BDFD. The monthly history above follows the official announcements for app release dates; this list tracks documentation additions only.</p>

- [`$addActionRow`](./bdscript/addActionRow.md)
- [`$addAttachment`](./bdscript/addAttachment.md)
- [`$addButtonCV2`](./bdscript/addButtonCV2.md)
- [`$addChannelSelect`](./bdscript/addChannelSelect.md)
- [`$addCheckbox`](./bdscript/addCheckbox.md)
- [`$addCheckboxGroup`](./bdscript/addCheckboxGroup.md)
- [`$addCheckboxGroupOption`](./bdscript/addCheckboxGroupOption.md)
- [`$addFile`](./bdscript/addFile.md)
- [`$addFileUpload`](./bdscript/addFileUpload.md)
- [`$addImageUpload`](./bdscript/addImageUpload.md)
- [`$addLabel`](./bdscript/addLabel.md)
- [`$addMentionableSelect`](./bdscript/addMentionableSelect.md)
- [`$addRadioGroup`](./bdscript/addRadioGroup.md)
- [`$addRadioGroupOption`](./bdscript/addRadioGroupOption.md)
- [`$addRoleSelect`](./bdscript/addRoleSelect.md)
- [`$addSelectDefaultValue`](./bdscript/addSelectDefaultValue.md)
- [`$addSticker`](./bdscript/addSticker.md)
- [`$addStringSelect`](./bdscript/addStringSelect.md)
- [`$addStringSelectOption`](./bdscript/addStringSelectOption.md)
- [`$addUserSelect`](./bdscript/addUserSelect.md)
- [`$appendOptionSuggestion`](./bdscript/appendOptionSuggestion.md)
- [`$async`](./bdscript/async.md)
- [`$autoCompleteOptionName`](./bdscript/autoCompleteOptionName.md)
- [`$autoCompleteOptionValue`](./bdscript/autoCompleteOptionValue.md)
- [`$await`](./bdscript/await.md)
- [`$channelPerms`](./bdscript/channelPerms.md)
- [`$cloneChannel`](./bdscript/cloneChannel.md)
- [`$deleteEmojis`](./bdscript/deleteEmojis.md)
- [`$deleteStickers`](./bdscript/deleteStickers.md)
- [`$endasync`](./bdscript/endasync.md)
- [`$getChannelSelectChannelCount`](./bdscript/getChannelSelectChannelCount.md)
- [`$getChannelSelectChannelID`](./bdscript/getChannelSelectChannelID.md)
- [`$getChannelSelectChannelIDs`](./bdscript/getChannelSelectChannelIDs.md)
- [`$getMentionableSelectUserCount`](./bdscript/getMentionableSelectUserCount.md)
- [`$getMentionableSelectUserID`](./bdscript/getMentionableSelectUserID.md)
- [`$getMentionableSelectUserIDs`](./bdscript/getMentionableSelectUserIDs.md)
- [`$getRoleSelectRoleCount`](./bdscript/getRoleSelectRoleCount.md)
- [`$getRoleSelectRoleID`](./bdscript/getRoleSelectRoleID.md)
- [`$getRoleSelectRoleIDs`](./bdscript/getRoleSelectRoleIDs.md)
- [`$getStringSelectCount`](./bdscript/getStringSelectCount.md)
- [`$getStringSelectValue`](./bdscript/getStringSelectValue.md)
- [`$getStringSelectValues`](./bdscript/getStringSelectValues.md)
- [`$getUserSelectUserCount`](./bdscript/getUserSelectUserCount.md)
- [`$getUserSelectUserID`](./bdscript/getUserSelectUserID.md)
- [`$getUserSelectUserIDs`](./bdscript/getUserSelectUserIDs.md)
- [`$httpAddHeader`](./bdscript/httpAddHeader.md)
- [`$httpDelete`](./bdscript/httpDelete.md)
- [`$httpGet`](./bdscript/httpGet.md)
- [`$httpGetHeader`](./bdscript/httpGetHeader.md)
- [`$httpPatch`](./bdscript/httpPatch.md)
- [`$httpPost`](./bdscript/httpPost.md)
- [`$httpPut`](./bdscript/httpPut.md)
- [`$httpRemoveHeader`](./bdscript/httpRemoveHeader.md)
- [`$httpResult`](./bdscript/httpResult.md)
- [`$httpStatus`](./bdscript/httpStatus.md)
- [`$inputValues`](./bdscript/inputValues.md)
- [`$jsonArray`](./bdscript/jsonArray.md)
- [`$jsonArrayAppend`](./bdscript/jsonArrayAppend.md)
- [`$jsonArrayCount`](./bdscript/jsonArrayCount.md)
- [`$jsonArrayIndex`](./bdscript/jsonArrayIndex.md)
- [`$jsonArrayPop`](./bdscript/jsonArrayPop.md)
- [`$jsonArrayReverse`](./bdscript/jsonArrayReverse.md)
- [`$jsonArrayShift`](./bdscript/jsonArrayShift.md)
- [`$jsonArraySort`](./bdscript/jsonArraySort.md)
- [`$jsonArrayUnshift`](./bdscript/jsonArrayUnshift.md)
- [`$jsonClear`](./bdscript/jsonClear.md)
- [`$jsonExists`](./bdscript/jsonExists.md)
- [`$jsonJoinArray`](./bdscript/jsonJoinArray.md)
- [`$jsonParse`](./bdscript/jsonParse.md)
- [`$jsonPretty`](./bdscript/jsonPretty.md)
- [`$jsonSet`](./bdscript/jsonSet.md)
- [`$jsonSetString`](./bdscript/jsonSetString.md)
- [`$jsonStringify`](./bdscript/jsonStringify.md)
- [`$jsonUnset`](./bdscript/jsonUnset.md)

</details>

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
- Added `$addStringSelect[]`
- Added `$addStringSelectOption[]`
- Added `$getStringSelectValue[]`
- Added `$getStringSelectValues[]`
- Added `$getStringSelectCount`
- Added `$addChannelSelect[]`
- Added `$getChannelSelectChannelID[]`
- Added `$getChannelSelectChannelIDs[]`
- Added `$getChannelSelectChannelCount`

</details>

# 2025

## December
- Added "Sign out other sessions" button
- Smoother animations in the app
- Redesigned Premium Points shop 
- A lot of app bug fixes
- HTTP Timeout Limit: 5s > 35s
- Fixed `$ceil[]`
- Fixed `$floor[]`
- Fixed `$getLeaderboardPosition[]`
- AI Quota: 5000 > 10000
- Log Quota: 1500 > 3000
- Updated BDFD App icon for Android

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
- BDScript bug fixes

## February
- Fixed app crashing during premium points purchases

## January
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

# 2024
   
## August
- Added `$log[]`
- Added `$logQuota`
- Added `$suppressErrorLogging`
- Added `$ceil[]`
- Added `$floor[]`
- Added `$sqrt[]`
- Added `$isInteger[]`

<details><summary>Previous Updates</summary>

## July
- Added `$setUserRoles[]`
- Added `$getLeaderboardPosition[]`
- Added `$isBooster[]`

## June
- Added `$ai[]`
- Added `$aiQuota`

## March
- Fixed the bot sometimes duplicating its answer
- Fixed `$onlyForIDs[]` not working correctly on big nodes

</details>

# 2023

## June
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

<details><summary>Previous Updates</summary>

## May
- Fixed `$min[]` and `$max[]` not working with floats

## April
- Fixed caching timeout information

## March
- Fixed callbacks not always getting detected
- Fixed JSON functions inability to correctly return an object
- Fixed `$jsonArrayPop[]` and `$jsonArrayShift[]` only working once on an array
- Fixed a bug where `$jsonArrayPop[]` and `$jsonArrayShift[]` would stop execution when trying to operate on an empty array
- Fixed `$round[]` adding trailing zeros
- Added `$removeAllComponents`

## February
- Fixed caching issues for leaderboards
- Added `$jsonArrayShift[]`
- Added `$jsonArrayUnshift[]`
- Added `$jsonArrayPop[]`
- Added `$jsonJoinArray[]`

## January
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

# 2022

## December
- Added limit on input numbers to 2<sup>128</sup> on the basic math functions
- Fixed BDScript 2 having problems with handling unicode characters
- Fixed `$stop` causing undefined behaviour
- Added `$getBanReason[]`
- Fixed caching issues for the text splitting functions
- Fixed issues with custom images

<details><summary>Previous Updates</summary>

## November
- Deprecated `$userJoinedDiscord[]` in favor of `$creationDate[]`
- Added `Format` argument to `$creationDate[]`
- Added `$editSplitText[]`
- Added `$serverEmojis[]`
- Added `$setChannelVar[]`
- Added `$getChannelVar[]`
- Added `$resetChannelVar[]`
- Added `channel` option to `$variablesCount[]`
- Fixed BDScript 2's escaping not working in some cases

## October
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
- Fixed the guild list fetching issue
- Added `$parentID`

## September
- Added `channelID` field to `$awaitFunc[]`
- Added `$trimContent`
- Fixed fetching guilds not always working in the app
- Added `$slashID`
- Fixed slash command reordering
- Added intent autodetection 
- Added `globaluser` option to `$variablesCount[]`
- Added support for big numbers in the math functions
- Added new text tutorial
- Fixed `$checkUserPerms[]` ignoring channel permissions
- Fixed `$addReactions[]` not working on slash commands
- Fixed `Ticket number` argument not working in `$newTicket[]`
- Fixed `$httpAddHeader[]`
- Fixed some callbacks not being detected as callbacks
- Fixed attachments not working in slash commands

## August
- Added `$scriptLanguage`
- Fixed `$stop` breaking `$if[]`
- Renamed `$customImage[]` argument to `Custom image tag`
- Added `$hypesquad[]`
- Added `$dmChannelID[]`
- Fixed the app's max choices limit
- Fixed `$registerGuildCommands[]` removing previously registered commands
- Fixed `$reply` not working in DMs
- Made it possible to return milliseconds and nanoseconds in `$getTimestamp[]`
- Fixed `$addTextInput[]` not verifying max length
- Fixed `$url[]` returning an error when no input was provided
- Added `$userServerAvatar[]`
- Fixed `$cropText[]` not supporting unicode
- Not putting required slash command options on top no longer breaks the commands

## July
- Added hex to the color picker
- Fixed `$executionTime` not working inside embed fields
- App now sends notification when bot hosting is expired
- Added `$sendNotification[]` for premium bots
- Made it possible to use only one option in a select menu
- Fixed `$editChannelPerms[]`
- Fixed verification of slash command names
- Fixed `$sort` not working with `-1` as return amount

## June
- Fixed `$onlyBotChannelPerms[]`
- Fixed description verification in `$addSelectMenuOption[]` and `$editSelectMenuOption[]`
- Updated limits of select menu options
- Fixed updating components which are refering to `$messageID`

## May
- Fixed token issues
- Fixed disappearing slash command options
- `AllowedMentions` field is now used in `$channelSendMessage[]`, `$sendEmbedMessage[]` and `$sendMessage[]`
- Fixed black screen after bot creation
- Fixed in-app tutorial
- Fixed escaping response in interactions
- Fixed cooldown error messages
- Fixed empty values in variables not getting saved
- Fixed userID being ignored when guildID is passed to `$getUserVar[]`

## April
- Added `"return ID of the ticket message"` argument to `$newTicket[]`
- Fixed disappearing slash commands from the app's state

## March
- Added `$toTitleCase[]`
- Fixed invite permission calculator
- Fixed `$suppressErrors[]` and `$embedSuppressErrors[]` getting ignored by components errors
- Fixed updating some components
- Added `$registerGuildCommands[]`
- Added `$unregisterGuildCommands[]`
- Added `/callback_list`, `/callback_tag_list`, and `/callback/:callback_tag` endpoints to public BDFD API

## February
- `$httpResult[]` can return JSON now
- Fixed `$httpResult[]` not working with multiple requests
- Saving a command in the webapp no longer restarts the bots
- Optimized slash commands resynchronization
- Fixed custom images not working after saving a command
- Made it possible to escape `\` by using `\\`
- Removed user permission check for `$ban[]`, `$banID[]`, `$unban[]` and `$unbanID[]`
- Added `$newModal[]`
- Added `$addTextInput[]`
- Added `$input[]`
- Deprecated `$channelIDFromName[]`, use `$channelID[]` instead
- Added `$onlyForCategories[]`
- Fixed `$modifyChannelPerms[]` ignoring last permission
- Added `$onAutoComplete[]` callback
- Added `$autoCompleteOptionName`
- Added `$autoCompleteOptionValue`
- Added `$appendOptionSuggestion[]`

## January
- Added `$unescape[]`
- Added a neutral permission (`/<perm>`) to `$modifyChannelPerms[]`
- Added stop bot button in the app
- Added restart bot button in the app
- Added `$editChannelPerms[]` (replacement for the deprecated `$modifyChannelPerms[]`)
- Added `$roleGrant[]` (replacement for the deprecated `$giveRole[]` and `$takeRole[]`)
- Fixed component functions inside `$async[]` scope
- Increased the limit of http functions in one command to `5`
- Fixed `$userPerms[]`
- Fixed some bugs regarding math commands
- Added public BDFD API
- Added `$serverDescription[]`

</details>

# 2021

## December
- Saving a command no longer causes the bot to restart
- Fixed `$noMentionMessage[]` in BDScript 2
- Added `$timeout[]` and `$untimeout[]`
- `$mute[]` and `$unmute[]` has been marked as deprecated
- Added `guildID` argument to `$getUserVar[]` and `$setUserVar[]`
- Fixed the issue with some bots not starting with invalid intents enabled
- Fixed the role cache
- Slash command's option description is now required
- Added `$shardID[]`
- Added sharding
- Improved interaction handling
- Added `$defer`
- Fixed getting invites
- Added debug information inside the app for translators
- Fixed `$serverNames`
- Added `%` *(modulo)* to `$calculate[]`
- Fixed removing custom images
- Added missing permissions
- Fixed unintentional server restarts
- The last argument in `$replaceText[]` is now optional

<details><summary>Previous Updates</summary>

## November
- Added `$reply[]`
- Added `$trimSpace[]`
- Added `$url[]`
- Upgraded the database
- Sped up the node starting time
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

## October
- Added `$deleteMessage[]`
- Added `$hostingExpireTime[]`
- Added timestamp option to `$premiumExpireTime`
- Fixed `$isUserDMEnabled[]`
- Fixed `image` parameter in `$sendEmbedMessage[]` and `$webhookSend[]`
- Fixed caching issue for `$serverIcon`
- Made it possible to use empty labels in the buttons
- New UI
- Added search bar in the variables section
- Made it possible to use `https://youtu.be/` URL in the streaming statuses
- Added `$getTextSplitIndex[]`
- Added `$serverChannelExists[]`
- Fixed `$changeUsername[]` and `$changeUsernameWithID[]` not working on the current bot
- Made `$ephemeral` work with the buttons
- Fixed global variables not getting saved
- Fixed `$deletecommand` not getting catched by `$try` block
- Made it possible to open function's wiki article from the functions list

## September
- Updated ToS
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

## August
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
- Fixed the issue with bots not working in threads
- Added `$startThread[]`
- Added `$webhookColor[]`
- Fixed optional field in `$getServerVar[]`
- Fixed floating points in `$onlyIf[]` conditions
- Added `$webhookDelete[]`
- Added `$webhookSend[]`
- Removed permission check from `$modifyChannelPerms[]`
- Made it possible to use multiple `$onInteraction[]`s
- Added `$onInteraction` callback (without `[]`)
- Added `$customID`
- Made it possible to use different scripting languages in callbacks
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
- Made command saving faster

## July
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

## June
- Fixed `$sendMessage[]` not working in normal BDScript
- Fixed `$checkUserPerms[]`
- Added BDScript 2 script language
- Added to BDScript 2:
   - `$try`, `$catch` and `$error`
   - `$eval[]`
   - `$optOff[]`
   - `$stop[]`
   - `$var[]`
- Added customizable code highlighting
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

## May
- Fixed a bug which allowed executing certain types of callbacks as normal commands
- Fixed member caching issue
- Fixed caching bots
- Fixed changing tokens in the webapp
- Fixed `$isUserDMEnabled[]`
- Added `$addButton[]`
- Added `$editButton[]`
- Added `$removeButtons` and `$removeButtons[]`
- Added `$onInteraction[]` callback
- Fixed some issues with slash commands
- Added `$c[]`

## April
- Added `$httpGet[]`, `$httpPost[]`, `$httpPut[]`, `$httpDelete[]` and `$httpPatch[]`
- Improved overall caching
- Added `$httpResult[]`
- Made command execution faster

## March
- Added `$cropText[]`
- Added `userID` field to `$awaitFunc[]`
- Fixed removing normal commands and slash commands
- Added `$removeLinks[]`
- Made returning authorID optional in `$findUser[]`
- Added `$slowmode[]`
- Added `$checkUserPerms[]`
- Added `$isNSFW[]`
- Fixed setting NSFW in `$modifyChannel[]`
- Fixed `$userJoined[]` and `$userJoinedDiscord[]`
- Added `$editMessage[]`
- Fixed caching for new members.
- Added `$slashCommandsCount`
- Added `$botID`
- Added more permissions:
   - `AttachFiles`
   - `TTS`
   - `ManageWebhooks`
   - `EmbedLinks`
   - `ExternalEmojis`
- Added `$serverCooldown[]`
- Fixed an issue with not expiring app bans
- Fixed some issues with `[` and `]`
- Fixed problems with slash commands and cooldowns

## February
- Added `$sendMessage[]`
- Added `$reply`
- Added slash commands
- Fixed mentions in `$findChannel[]`
- Improved performance in the command interpreter
- Optimized reaction handlers
- Added `$isSlash`
- Added new optional field to `$message[]`
- Fixed semicolons in `$channelSendMessage[]`

## January
- Fixed a problem with statuses not showing up
- Fixed an issue with mentions not working
- Fixed loading bots from database
- Increased duration to 40 minutes for `$deleteIn[]`, `$editIn[]`, `$editEmbedIn[]`, `$replyIn[]`
- Added if statements (`$if[]`, `$else`, `$endif`)
- GuildID is now returned instead of `everyone` in `$lowestRole[]` and `$highestRole[]`
- Space commands have been removed (you can still use `$alwaysReply`)
- Added `$channelTopic[]`
- Fixed issues with streaming status
- Fixed the issue with tags/discriminators not working for `$userID[]` and `$findUser[]` 
- Added `$findChannel[]` and `$channelExists[]`
- Added `$userJoined[]` and `$userJoinedDiscord[]`

</details>

# 2020

## December
- Timezones in `$time[]` has been fixed
- Updated Discord API version
- Added Competing presence
- Added `$botLeave[]`
- Fix for `$getLeaderboardValue[]`
- Added `userID` option to `$resetUserVar`
- Added `serverID` option to `$serverOwner`
- Added `$premiumExpireTime`

<details><summary>Previous Updates</summary>

## November
- Fixed disappearing bot status
- Fixed `$serverCount` in bot status
- Improved caching
- Functions that require privileged intents are now marked accordingly 
- Added `$getLeaderboardValue[]`
- Added `$awaitReactions[]`
- Awaited commands are now available for everyone
- Added awaited reactions
- Fixed problems with DMs

## October
- Optimized memory usage
- Added member and presence intents
- Added `$editEmbedIn[]`
- Added `serverID` field to server variables
- Allowed using awaited functions in awaited commands
- Fixed leaderboards
- Fixed `$randomMention`, `$randomUser` and `$randomUserID`
- Added `$awaitReactions[]` for premium bots
- Added `$usedEmoji`
- `$deletecommand` sends an error now
- Fixed `$serverVerificationLvl` not working on very high verification servers
- Fixed reconnecting bots to gateway

## September
- Added `$ignoreTriggerCase` for premium bots
- Fixed caching guilds
- `$findUser[]` & `$findRole[]` are no longer case sensitive
- `$findUser[]` returns authorID if no user found
- Added awaited commands for premium bots
- Fixed weird brackets in embeds
- Added trigger list in the app

## August
- Migrated to the new infrastructure (new database and API)
- Premium released
- Fixed `$isMentionable[]`
- Fixed `$isHoisted[]`
- Added `$removeSplitTextElement[]`
- `$userAvatar[]` no longer stops code execution
- Fixed `$argCount[]`
- Added `$findUser[]`
- Added `$findRole[]`
- Added `$disableSpecialEscaping`

## July
- Renamed `$splitText[]` to `$getSplitText[]` to avoid confusion _(`$splitText[]` still works)_
- Added `$joinSplitText[]`
- Added `$getInviteInfo[]`
- Added `$guildID[]`
- Fixed `$numberSeparator[]` in the bot's status
- `$roleID[]` and `$channelID[]` no longer stop code execution
- Enabled BDScript Unstable for callbacks
- Added `$getTextSplitLength`

## June
- Fixed `$getReactions[]` in BDScript Unstable
- Fixed bracket escaping for some commands in BDScript Unstable
- Fixed `$modifyChannel[]` (random slowmodes added on channels)

## May
- Fixed `$onlyBotPerms[]`
- Bot Designer List Open Beta
- Added `$botListDescription[]` and `$botListHide`
- Fixed brackets issue in `$serverNames`
- Other bug fixing for Bot Designer and Bot Designer List

## April
- Fixed `$serverIcon`
- Added `$changeCooldownTime[]`
- Disabled `$randomUserID`, `$'randomUserID`, `$deleteIn` and `$dm` in `$onMessageDelete`
- Fixed `$addField[]`
- Added error message in `$getServerVar[]` when provided variable does not exist
- Fixed `$userID[]` to not stop code execution, if user is not found
- Added `$botLeave`
- Removed permission check from `$clear` command.
- Fixed `$isAdmin[]`

## March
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

## February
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

## January
- Final premium preparations
- Space commands for premium bots
- Added `sendChannelMessage()` to JS
- Added `$isNumber[]`
- Better description for` $replaceText[]`
- Removed `#` from `$getRoleColor[]`
- Added possibility of adding custom error message to `$suppressErrors[]`
- Added `$embedSuppressErrors[]`
- Added `$getServerVar[]` in command's name for premium bots
- Added custom separators to `$numberSeparator[]`
- Fixed issue with `+` and `-` in `$numberSeparator[]`
- iOS release
- Added `$isBot[]`
- Added `userID` option to `$takeRole[]`
- Fixed problems with timezones
- `@everyone` role shows up now when it's a highest/lowest role in `$highestRole/$lowestRole`
- `@everyone` role now works in `$rolePosition[]`
- Added multi-line support for `$replaceText[]`
- Fixed no errors in `$roleID[]`
- Added `$toUppercase[]` and `$toLowercase[]`
- Added `roleID` and `userID` to `$modifyChannelPerms[]`
- Added `$authorOfMessage[]`
- Added `$userID[]`
- Improved servers response time by over 10x
- Fixed issues with `$setServerVar[]` and `$setUserVar[]`
- Added multi-line support for `$textSplit[]`
- Fixed brackets in `$username`

</details>

# 2019

## December
- Fixed high ping issues
- Fixed whole bunch of other issues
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
- Created status website <https://status.botdesignerdiscord.com>
- Web version of *Bot Designer for Discord* has been moved to new address <https://botdesignerdiscord.com>
- Fixed some issues in web version
- Fixed `$banID[]`
- Preparations for premium points

<details><summary>Previous Updates</summary>

## November
- Added `$rolePosition[]`
- Released translation strings to volunteers
- Added `kick()` and `ban()` to JS
- Released new stable version
</details>

```admonish abstract title="Flowchart Changelog"
If you want to see the BDScript changelog, [click here](./FLOWCHART_CHANGELOG.md).
```

```admonish tip
If you want to access this changelog externally, we have a [JSON version](https://raw.githubusercontent.com/NilPointer-Software/bdfd-wiki/dev/external/CHANGELOG.json) of the changelog to which you can send a GET request and work with a JSON document further.
```



