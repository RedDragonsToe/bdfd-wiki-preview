# $messageContains
<div class="functionTags">
  <span id="PremiumTag">Premium</span>
  <span id="CallbackTag">Callback</span>
</div>

`$messageContains[]` is a [callback](./introduction.md) that allows you to create a trigger with multiple phrases. In addition, the bot also looks for those phrases anywhere in the author's message. This feature is great for creating an auto-response or auto-moderation system.

## Syntax
```
$messageContains[Word;...]
```

### Parameters
- `Word` `(Type: String || Flag: Required)`: The phrases/words the bot checks for. Separate phrases using `;`.

## Example
1. Create a new command with `$messageContains[Hello;Hey]` as its trigger. Replace `Hello` and `Hey` with the words or phrases you want to match.
2. Put text in the reply message/code.

    ![example](https://user-images.githubusercontent.com/69215413/114110028-8d714000-98a4-11eb-9e75-6d6ea5882756.png)

3. If a message contains either `Hello` or `Hey`, the bot responds with "Hello there! How are you?".
   ``` discord yaml
   - user_id: 246604909451935745
     username: noituri
     color: "#FF0000"
     content: |
       Hello Bot!

   - user_id: 566613317972394004
     username: Wiki Bot
     color: "#748BD4"
     bot: true
     verified: true
     content: |
       Hello there! How are you?

   - user_id: 729343563401265193
     username: Nicky
     color: "#EE7908"
     content: |
       Hey everyone!

   - user_id: 566613317972394004
     username: Wiki Bot
     color: "#748BD4"
     bot: true
     verified: true
     content: |
       Hello there! How are you?
    ```
