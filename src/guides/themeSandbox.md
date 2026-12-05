# Theme Sandbox

```admonish tip
Open the browser DevTools with `F12`. Use the Elements panel to edit styles or the console to test DOM changes without creating a commit. Reloading the page restores the committed theme.
```

## Syntax

```
$userData[User ID;Property]
```

## Example

```
$nomention
Display name: $userData[$authorID;globalName]
Server tag: $userData[$authorID;serverTag]
Is bot?: $userData[$authorID;isBot]
```

## Two-line block

```
$nomention
Result: $forumTags[Forum Channel ID;, ]
```

## Long line block

```
$nomention
$canvasCreate[review_canvas;400;300;#23272A]
$canvasGradient[review_canvas;20;20;360;260;#5865F2;#EB459E;diagonal;16]
$canvasAttach[review_canvas;review.png]
```

## Elements to test

- `.code-container`: the complete code block.
- `.line-numbers`: the number column.
- `.line-number`: an individual line number.
- `.code-content`: the code area.
- `.code-line`: an individual code line.
- `.code-line.is-hovered`: the currently hovered code line.
- `.line-number.is-hovered`: the corresponding hovered line number.
