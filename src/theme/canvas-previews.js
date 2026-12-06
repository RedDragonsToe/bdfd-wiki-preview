(function () {
	const pageName = location.pathname.split("/").pop().replace(/\.html$/, "");
	if (!/^canvas[A-Z]/.test(pageName)) return;

	const botMessage = document.querySelector("discord-message[bot]");
	const example = [...document.querySelectorAll("pre code")].find((block) =>
		block.textContent.includes("$nomention") &&
		block.textContent.includes("$canvas")
	);
	if (!botMessage || !example) return;

	const commands = example.textContent
		.split(/\r?\n/)
		.map((line) => {
			const match = line.trim().match(/^\$(canvas[A-Za-z]+)\[([^\]]*)\]$/);
			return match
				? { name: match[1], args: match[2].split(";").map((arg) => arg.trim()) }
				: null;
		})
		.filter(Boolean);

	function numberArg(args, index, fallback) {
		if (args[index] === undefined || args[index] === "") return fallback;
		const value = Number(args[index]);
		if (!Number.isFinite(value)) {
			throw new Error(`Invalid numeric argument: ${args[index]}`);
		}
		return value;
	}

	function fontFor(size, font) {
		const weight = font === "bold" ? "700" : "400";
		const family = font === "orbitron" ? '"Orbitron", sans-serif' : "Arial, sans-serif";
		return `${weight} ${size}px ${family}`;
	}

	function positionElement(element, x, y, width, height, canvasWidth, canvasHeight) {
		element.style.position = "absolute";
		element.style.left = `${(x / canvasWidth) * 100}%`;
		element.style.top = `${(y / canvasHeight) * 100}%`;
		element.style.width = `${(width / canvasWidth) * 100}%`;
		element.style.height = `${(height / canvasHeight) * 100}%`;
		element.style.boxSizing = "border-box";
	}

	function scaledLength(value, canvasWidth) {
		return `${(value / canvasWidth) * 100}cqw`;
	}

	function createShape(parent, className, x, y, width, height, canvasWidth, canvasHeight) {
		const element = document.createElement("div");
		element.className = className;
		positionElement(element, x, y, width, height, canvasWidth, canvasHeight);
		parent.appendChild(element);
		return element;
	}

	function validatedImageSource(source) {
		if (typeof source !== "string" || !source.trim()) throw new Error("Preview image URL is missing.");
		const imageURL = new URL(source, document.baseURI);
		if (!["http:", "https:"].includes(imageURL.protocol)) {
			throw new Error(`Unsupported preview image URL protocol: ${imageURL.protocol}`);
		}
		return imageURL.href;
	}

	function appendImage(parent, source, alt, x, y, width, height, radius, fit, opacity, canvasWidth, canvasHeight) {
		const objectFit = fit === "stretch" ? "fill" : fit;
		if (!["cover", "contain", "fill"].includes(objectFit)) {
			throw new Error(`Unsupported preview image fit: ${fit}`);
		}
		const image = document.createElement("img");
		image.className = "bdfd-preview-image";
		positionElement(image, x, y, width, height, canvasWidth, canvasHeight);
		parent.appendChild(image);
		image.src = validatedImageSource(source);
		image.alt = alt;
		image.decoding = "async";
		image.style.display = "block";
		image.style.objectFit = objectFit;
		image.style.borderRadius = scaledLength(radius, canvasWidth);
		image.style.opacity = String(Math.max(0, Math.min(100, opacity)) / 100);
		image.addEventListener("error", () => {
			console.error(`Preview image failed to load for ${pageName}: ${image.src}`);
		});
	}

	function drawImageCommand(parent, args, canvasWidth, canvasHeight) {
		const x = numberArg(args, 2, 0);
		const y = numberArg(args, 3, 0);
		const width = numberArg(args, 4, 128);
		const height = numberArg(args, 5, 128);
		const radius = numberArg(args, 6, 0);
		const fit = args[7] || "cover";
		const opacity = numberArg(args, 8, 100);
		appendImage(parent, args[1], "Image used by the canvasImage example", x, y, width, height, radius, fit, opacity, canvasWidth, canvasHeight);
	}

	function messageAvatar(message) {
		const avatar = message?.querySelector(".discord-author-avatar img");
		const source = avatar?.currentSrc || avatar?.getAttribute("src");
		if (!source) throw new Error("Could not find the avatar image in the Discord message preview.");
		return { source, alt: avatar.alt || "Discord user" };
	}

	function drawAvatar(parent, args, canvasWidth, canvasHeight) {
		const userId = (args[1] || "").toLowerCase();
		const messageList = botMessage.closest("discord-messages") || botMessage.parentElement;
		const messages = [...messageList.querySelectorAll("discord-message")];
		const botIndex = messages.indexOf(botMessage);
		let sourceMessage;

		if (userId === "$authorid") {
			sourceMessage = messages.slice(0, botIndex).reverse().find((message) => !message.hasAttribute("bot"));
		} else if (userId === "$botid") {
			sourceMessage = botMessage;
		} else {
			throw new Error(`The preview cannot resolve this canvasAvatar user ID: ${args[1]}`);
		}

		const avatar = messageAvatar(sourceMessage);
		const x = numberArg(args, 2, 0);
		const y = numberArg(args, 3, 0);
		const size = numberArg(args, 4, 64);
		const shape = args[5] || "circle";
		const radius = shape === "circle" ? size / 2
			: shape === "rounded" ? Math.min(16, size / 5)
				: shape === "square" ? 0
					: null;
		if (radius === null) throw new Error(`Unsupported canvasAvatar shape: ${shape}`);
		appendImage(parent, avatar.source, `${avatar.alt} avatar`, x, y, size, size, radius, "cover", 100, canvasWidth, canvasHeight);
	}

	function applyBlur(preview, amount, canvasWidth) {
		const blurredLayer = document.createElement("div");
		blurredLayer.style.cssText = `position:absolute;inset:0;filter:blur(${scaledLength(amount, canvasWidth)})`;
		while (preview.firstChild) blurredLayer.appendChild(preview.firstChild);
		preview.appendChild(blurredLayer);
	}

	function drawCommands(preview, canvasWidth, canvasHeight) {
		for (const { name, args } of commands) {
			switch (name) {
				case "canvasCreate": {
					const color = args[3];
					if (color) preview.style.backgroundColor = color;
					break;
				}
				case "canvasRect": {
					const x = numberArg(args, 1, 0);
					const y = numberArg(args, 2, 0);
					const width = numberArg(args, 3, 0);
					const height = numberArg(args, 4, 0);
					const color = args[5] || "#FFFFFF";
					const radius = numberArg(args, 6, 0);
					const rect = createShape(preview, "bdfd-preview-rect", x, y, width, height, canvasWidth, canvasHeight);
					rect.style.backgroundColor = color;
					rect.style.opacity = String(numberArg(args, 7, 100) / 100);
					rect.style.borderRadius = scaledLength(radius, canvasWidth);
					const borderWidth = numberArg(args, 8, 0);
					if (borderWidth > 0) rect.style.border = `${scaledLength(borderWidth, canvasWidth)} solid ${color}`;
					break;
				}
				case "canvasCircle": {
					const x = numberArg(args, 1, 0);
					const y = numberArg(args, 2, 0);
					const radius = numberArg(args, 3, 0);
					const color = args[4] || "#FFFFFF";
					const circle = createShape(preview, "bdfd-preview-circle", x - radius, y - radius, radius * 2, radius * 2, canvasWidth, canvasHeight);
					circle.style.backgroundColor = color;
					circle.style.borderRadius = "50%";
					circle.style.opacity = String(numberArg(args, 5, 100) / 100);
					const borderWidth = numberArg(args, 6, 0);
					if (borderWidth > 0) circle.style.border = `${scaledLength(borderWidth, canvasWidth)} solid ${color}`;
					break;
				}
				case "canvasLine": {
					const x1 = numberArg(args, 1, 0);
					const y1 = numberArg(args, 2, 0);
					const x2 = numberArg(args, 3, 0);
					const y2 = numberArg(args, 4, 0);
					const line = createShape(preview, "bdfd-preview-line", x1, y1, Math.hypot(x2 - x1, y2 - y1), numberArg(args, 6, 1), canvasWidth, canvasHeight);
					line.style.backgroundColor = args[5] || "#FFFFFF";
					line.style.borderRadius = "999px";
					line.style.opacity = String(numberArg(args, 7, 100) / 100);
					line.style.transformOrigin = "0 50%";
					line.style.transform = `rotate(${Math.atan2(y2 - y1, x2 - x1)}rad)`;
					break;
				}
				case "canvasGradient": {
					const x = numberArg(args, 1, 0);
					const y = numberArg(args, 2, 0);
					const width = numberArg(args, 3, 0);
					const height = numberArg(args, 4, 0);
					const direction = args[7] || "horizontal";
					const angle = direction === "vertical" ? "to bottom"
						: direction === "diagonal-reverse" ? "to bottom left"
							: direction === "diagonal" ? "to bottom right" : "to right";
					const gradient = createShape(preview, "bdfd-preview-gradient", x, y, width, height, canvasWidth, canvasHeight);
					gradient.style.background = `linear-gradient(${angle}, ${args[5] || "#FFFFFF"}, ${args[6] || "#000000"})`;
					gradient.style.borderRadius = scaledLength(numberArg(args, 8, 0), canvasWidth);
					break;
				}
				case "canvasProgressBar": {
					const x = numberArg(args, 1, 0);
					const y = numberArg(args, 2, 0);
					const width = numberArg(args, 3, 0);
					const height = numberArg(args, 4, 0);
					const progress = Math.max(0, Math.min(100, numberArg(args, 5, 0))) / 100;
					const radius = numberArg(args, 8, 0);
					const bar = createShape(preview, "bdfd-preview-progress", x, y, width, height, canvasWidth, canvasHeight);
					bar.style.backgroundColor = args[7] || "#2C2F33";
					bar.style.borderRadius = scaledLength(radius, canvasWidth);
					bar.style.overflow = "hidden";
					const fill = document.createElement("div");
					fill.style.cssText = `width:${progress * 100}%;height:100%;background:${args[6] || "#5865F2"};border-radius:inherit`;
					bar.appendChild(fill);
					break;
				}
				case "canvasText": {
					const x = numberArg(args, 2, 0);
					const y = numberArg(args, 3, 0);
					const size = numberArg(args, 4, 16);
					const maxWidth = numberArg(args, 7, 0);
					const align = args[6] || "left";
					let width = maxWidth;
					if (!width) {
						width = align === "right" ? x
							: align === "center" ? Math.min(x, canvasWidth - x) * 2
								: canvasWidth - x;
					}
					let left = x;
					if (align === "right") left -= width;
					else if (align === "center") left -= width / 2;
					const text = createShape(preview, "bdfd-preview-text", left, y, width, size * 1.5, canvasWidth, canvasHeight);
					text.textContent = args[1] || "";
					text.style.font = fontFor(size, args[8] || "regular");
					text.style.fontSize = scaledLength(size, canvasWidth);
					text.style.color = args[5] || "#FFFFFF";
					text.style.textAlign = align;
					text.style.whiteSpace = "nowrap";
					break;
				}
				case "canvasWrapText": {
					const text = args[1];
					const x = numberArg(args, 2, 0);
					const startY = numberArg(args, 3, 0);
					const width = numberArg(args, 4, 0);
					const size = numberArg(args, 5, 16);
					const color = args[6] || "#FFFFFF";
					const align = args[7] || "left";
					const maxLines = numberArg(args, 8, 10);
					const wrappedText = createShape(preview, "bdfd-preview-wrap-text", x, startY, width, size * 1.3 * maxLines, canvasWidth, canvasHeight);
					wrappedText.textContent = text || "";
					wrappedText.style.font = fontFor(size, args[9] || "regular");
					wrappedText.style.fontSize = scaledLength(size, canvasWidth);
					wrappedText.style.lineHeight = "1.3";
					wrappedText.style.color = color;
					wrappedText.style.textAlign = align;
					wrappedText.style.overflow = "hidden";
					wrappedText.style.display = "-webkit-box";
					wrappedText.style.webkitBoxOrient = "vertical";
					wrappedText.style.webkitLineClamp = String(maxLines);
					wrappedText.style.whiteSpace = "normal";
					break;
				}
				case "canvasBlur":
					applyBlur(preview, numberArg(args, 1, 0), canvasWidth);
					break;
				case "canvasImage":
					drawImageCommand(preview, args, canvasWidth, canvasHeight);
					break;
				case "canvasAvatar":
					drawAvatar(preview, args, canvasWidth, canvasHeight);
					break;
				case "canvasEmoji":
				{
					const size = numberArg(args, 4, 64);
					const star = createShape(preview, "bdfd-preview-emoji", numberArg(args, 2, 0), numberArg(args, 3, 0), size, size, canvasWidth, canvasHeight);
					star.style.backgroundColor = "#FEE75C";
					star.style.clipPath = "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 92%, 50% 71%, 21% 92%, 32% 57%, 2% 35%, 39% 35%)";
					break;
				}
				case "canvasAttach":
					break;
				default:
					throw new Error(`Unsupported preview command: $${name}`);
			}
		}
	}

	function showCanvasPreview() {
		const createCommand = commands.find(({ name }) => name === "canvasCreate");
		if (!createCommand) return;
		const width = numberArg(createCommand.args, 1, 0);
		const height = numberArg(createCommand.args, 2, 0);
		if (width < 1 || height < 1 || width > 2000 || height > 2000 || width * height > 1500000) {
			throw new Error("Canvas preview dimensions exceed the documented limits.");
		}

		const preview = document.createElement("div");
		preview.className = "bdfd-code-preview";
		preview.setAttribute("role", "group");
		preview.setAttribute("aria-label", `${pageName} preview`);
		preview.style.position = "relative";
		preview.style.display = "block";
		preview.style.width = `${width}px`;
		preview.style.maxWidth = "100%";
		preview.style.aspectRatio = `${width} / ${height}`;
		preview.style.containerType = "inline-size";
		preview.style.overflow = "hidden";
		preview.style.margin = "8px 0";
		drawCommands(preview, width, height);

		const messageContent = botMessage.querySelector(".discord-message-compact-indent");
		if (!messageContent) {
			throw new Error(`Discord message content not found for ${pageName} preview.`);
		}
		messageContent.appendChild(preview);
	}

	function showMeasureTextPreview() {
		const command = commands.find(({ name }) => name === "canvasMeasureText");
		const response = botMessage.querySelector(".discord-message-markup");
		if (!command || !response) return;
		const size = numberArg(command.args, 1, 16);
		const measure = document.createElement("span");
		measure.textContent = command.args[0] || "";
		measure.style.position = "absolute";
		measure.style.visibility = "hidden";
		measure.style.whiteSpace = "pre";
		measure.style.font = fontFor(size, command.args[2] || "regular");
		document.body.appendChild(measure);
		const width = measure.getBoundingClientRect().width;
		measure.remove();
		response.textContent = `Browser estimate: ${width.toFixed(1)} px (BDFD metrics may differ).`;
		response.setAttribute("aria-live", "polite");
	}

	let hydrationFrames = 0;
	customElements.whenDefined("discord-message").then(() => {
		const render = () => {
			if (!botMessage.isConnected) return;
			if (!botMessage.classList.contains("hydrated")) {
				if (hydrationFrames++ >= 60) {
					console.error(`Discord message did not hydrate for ${pageName} preview.`);
					return;
				}
				requestAnimationFrame(render);
				return;
			}
			if (pageName === "canvasMeasureText") {
				showMeasureTextPreview();
				return;
			}
			showCanvasPreview();
		};
		requestAnimationFrame(render);
	});
})();
