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

	function roundedRect(context, x, y, width, height, radius) {
		const r = Math.max(0, Math.min(radius, width / 2, height / 2));
		context.beginPath();
		context.moveTo(x + r, y);
		context.lineTo(x + width - r, y);
		context.quadraticCurveTo(x + width, y, x + width, y + r);
		context.lineTo(x + width, y + height - r);
		context.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
		context.lineTo(x + r, y + height);
		context.quadraticCurveTo(x, y + height, x, y + height - r);
		context.lineTo(x, y + r);
		context.quadraticCurveTo(x, y, x + r, y);
		context.closePath();
	}

	function fillRoundedRect(context, x, y, width, height, radius, color) {
		roundedRect(context, x, y, width, height, radius);
		context.fillStyle = color;
		context.fill();
	}

	function drawAvatar(context, x, y, size, shape) {
		context.save();
		if (shape === "circle") {
			context.beginPath();
			context.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2);
		} else {
			roundedRect(context, x, y, size, size, Math.min(16, size / 5));
		}
		context.clip();
		context.fillStyle = "#5865F2";
		context.fillRect(x, y, size, size);
		context.fillStyle = "#E3E5E8";
		context.beginPath();
		context.arc(x + size / 2, y + size * 0.36, size * 0.18, 0, Math.PI * 2);
		context.fill();
		context.beginPath();
		context.moveTo(x + size * 0.15, y + size * 0.92);
		context.quadraticCurveTo(x + size * 0.18, y + size * 0.54, x + size / 2, y + size * 0.54);
		context.quadraticCurveTo(x + size * 0.82, y + size * 0.54, x + size * 0.85, y + size * 0.92);
		context.closePath();
		context.fill();
		context.restore();
	}

	function drawImagePlaceholder(context, args) {
		const x = numberArg(args, 2, 0);
		const y = numberArg(args, 3, 0);
		const width = numberArg(args, 4, 128);
		const height = numberArg(args, 5, 128);
		const radius = numberArg(args, 6, 0);
		context.save();
		roundedRect(context, x, y, width, height, radius);
		context.clip();
		context.fillStyle = "#5865F2";
		context.fillRect(x, y, width, height);
		context.fillStyle = "#E3E5E8";
		context.beginPath();
		context.arc(x + width * 0.5, y + height * 0.38, Math.min(width, height) * 0.18, 0, Math.PI * 2);
		context.fill();
		context.beginPath();
		context.moveTo(x + width * 0.15, y + height * 0.92);
		context.quadraticCurveTo(x + width * 0.2, y + height * 0.55, x + width * 0.5, y + height * 0.55);
		context.quadraticCurveTo(x + width * 0.8, y + height * 0.55, x + width * 0.85, y + height * 0.92);
		context.closePath();
		context.fill();
		context.restore();
	}

	function drawStar(context, x, y, size) {
		const center = size / 2;
		const outerRadius = size * 0.48;
		const innerRadius = size * 0.22;
		context.beginPath();
		for (let point = 0; point < 10; point++) {
			const radius = point % 2 === 0 ? outerRadius : innerRadius;
			const angle = -Math.PI / 2 + (point * Math.PI) / 5;
			const px = x + center + Math.cos(angle) * radius;
			const py = y + center + Math.sin(angle) * radius;
			if (point === 0) context.moveTo(px, py);
			else context.lineTo(px, py);
		}
		context.closePath();
		context.fillStyle = "#FEE75C";
		context.fill();
	}

	function applyBlur(canvas, context, amount) {
		const blurred = document.createElement("canvas");
		blurred.width = canvas.width;
		blurred.height = canvas.height;
		const blurredContext = blurred.getContext("2d");
		if (!blurredContext) return;
		blurredContext.filter = `blur(${amount}px)`;
		blurredContext.drawImage(canvas, 0, 0);
		context.clearRect(0, 0, canvas.width, canvas.height);
		context.drawImage(blurred, 0, 0);
	}

	function drawCommands(canvas, context) {
		for (const { name, args } of commands) {
			switch (name) {
				case "canvasCreate": {
					const color = args[3];
					if (color) {
						context.fillStyle = color;
						context.fillRect(0, 0, canvas.width, canvas.height);
					}
					break;
				}
				case "canvasRect": {
					const x = numberArg(args, 1, 0);
					const y = numberArg(args, 2, 0);
					const width = numberArg(args, 3, 0);
					const height = numberArg(args, 4, 0);
					const color = args[5] || "#FFFFFF";
					const radius = numberArg(args, 6, 0);
					context.save();
					context.globalAlpha = numberArg(args, 7, 100) / 100;
					fillRoundedRect(context, x, y, width, height, radius, color);
					const borderWidth = numberArg(args, 8, 0);
					if (borderWidth > 0) {
						roundedRect(context, x, y, width, height, radius);
						context.lineWidth = borderWidth;
						context.strokeStyle = color;
						context.stroke();
					}
					context.restore();
					break;
				}
				case "canvasCircle": {
					const x = numberArg(args, 1, 0);
					const y = numberArg(args, 2, 0);
					const radius = numberArg(args, 3, 0);
					const color = args[4] || "#FFFFFF";
					context.save();
					context.globalAlpha = numberArg(args, 5, 100) / 100;
					context.beginPath();
					context.arc(x, y, radius, 0, Math.PI * 2);
					context.fillStyle = color;
					context.fill();
					const borderWidth = numberArg(args, 6, 0);
					if (borderWidth > 0) {
						context.lineWidth = borderWidth;
						context.strokeStyle = color;
						context.stroke();
					}
					context.restore();
					break;
				}
				case "canvasLine": {
					context.save();
					context.globalAlpha = numberArg(args, 7, 100) / 100;
					context.beginPath();
					context.moveTo(numberArg(args, 1, 0), numberArg(args, 2, 0));
					context.lineTo(numberArg(args, 3, 0), numberArg(args, 4, 0));
					context.strokeStyle = args[5] || "#FFFFFF";
					context.lineWidth = numberArg(args, 6, 1);
					context.lineCap = "round";
					context.stroke();
					context.restore();
					break;
				}
				case "canvasGradient": {
					const x = numberArg(args, 1, 0);
					const y = numberArg(args, 2, 0);
					const width = numberArg(args, 3, 0);
					const height = numberArg(args, 4, 0);
					const direction = args[7] || "horizontal";
					const points = direction === "vertical"
						? [x, y, x, y + height]
						: direction === "diagonal-reverse"
							? [x + width, y, x, y + height]
							: direction === "diagonal"
								? [x, y, x + width, y + height]
								: [x, y, x + width, y];
					const gradient = context.createLinearGradient(...points);
					gradient.addColorStop(0, args[5] || "#FFFFFF");
					gradient.addColorStop(1, args[6] || "#000000");
					fillRoundedRect(context, x, y, width, height, numberArg(args, 8, 0), gradient);
					break;
				}
				case "canvasProgressBar": {
					const x = numberArg(args, 1, 0);
					const y = numberArg(args, 2, 0);
					const width = numberArg(args, 3, 0);
					const height = numberArg(args, 4, 0);
					const progress = Math.max(0, Math.min(100, numberArg(args, 5, 0))) / 100;
					const radius = numberArg(args, 8, 0);
					fillRoundedRect(context, x, y, width, height, radius, args[7] || "#2C2F33");
					fillRoundedRect(context, x, y, width * progress, height, radius, args[6] || "#5865F2");
					break;
				}
				case "canvasText": {
					const size = numberArg(args, 4, 16);
					context.save();
					context.font = fontFor(size, args[8] || "regular");
					context.fillStyle = args[5] || "#FFFFFF";
					context.textAlign = args[6] || "left";
					context.textBaseline = "top";
					const maxWidth = numberArg(args, 7, 0);
					if (maxWidth > 0) {
						context.fillText(args[1], numberArg(args, 2, 0), numberArg(args, 3, 0), maxWidth);
					} else {
						context.fillText(args[1], numberArg(args, 2, 0), numberArg(args, 3, 0));
					}
					context.restore();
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
					context.save();
					context.font = fontFor(size, args[9] || "regular");
					context.fillStyle = color;
					context.textAlign = align;
					context.textBaseline = "top";
					const words = text.split(/\s+/);
					const lines = [];
					let line = "";
					for (const word of words) {
						const candidate = line ? `${line} ${word}` : word;
						if (line && context.measureText(candidate).width > width) {
							lines.push(line);
							line = word;
						} else {
							line = candidate;
						}
					}
					if (line) lines.push(line);
					const textX = align === "center" ? x + width / 2 : align === "right" ? x + width : x;
					lines.slice(0, maxLines).forEach((value, index) => {
						context.fillText(value, textX, startY + index * size * 1.3, width);
					});
					context.restore();
					break;
				}
				case "canvasBlur":
					applyBlur(canvas, context, numberArg(args, 1, 0));
					break;
				case "canvasImage":
					drawImagePlaceholder(context, args);
					break;
				case "canvasAvatar":
					drawAvatar(
						context,
						numberArg(args, 2, 0),
						numberArg(args, 3, 0),
						numberArg(args, 4, 64),
						args[5] || "circle"
					);
					break;
				case "canvasEmoji":
					drawStar(
						context,
						numberArg(args, 2, 0),
						numberArg(args, 3, 0),
						numberArg(args, 4, 64)
					);
					break;
				case "canvasAttach":
					break;
				default:
					throw new Error(`Unsupported preview command: $${name}`);
			}
		}
	}

	function showCanvasPreview(attachment) {
		const createCommand = commands.find(({ name }) => name === "canvasCreate");
		if (!createCommand) return;
		const width = numberArg(createCommand.args, 1, 0);
		const height = numberArg(createCommand.args, 2, 0);
		if (width < 1 || height < 1 || width > 2000 || height > 2000 || width * height > 1500000) {
			throw new Error("Canvas preview dimensions exceed the documented limits.");
		}

		const canvas = document.createElement("canvas");
		canvas.width = width;
		canvas.height = height;
		canvas.className = "canvas-code-preview";
		canvas.setAttribute("role", "img");
		canvas.setAttribute("aria-label", `Illustrative ${pageName} canvas preview`);
		canvas.style.display = "block";
		canvas.style.width = `${width}px`;
		canvas.style.maxWidth = "100%";
		canvas.style.height = "auto";
		const context = canvas.getContext("2d");
		if (!context) return;
		drawCommands(canvas, context);

		const discordAttachment = document.createElement("div");
		discordAttachment.className = "discord-attachment canvas-code-attachment";
		const imageWrapper = document.createElement("div");
		imageWrapper.className = "discord-image-wrapper";
		imageWrapper.appendChild(canvas);
		discordAttachment.appendChild(imageWrapper);
		attachment.replaceWith(discordAttachment);
	}

	function showMeasureTextPreview() {
		const command = commands.find(({ name }) => name === "canvasMeasureText");
		const response = botMessage.querySelector(".discord-message-markup");
		if (!command || !response) return;
		const context = document.createElement("canvas").getContext("2d");
		if (!context) return;
		const size = numberArg(command.args, 1, 16);
		context.font = fontFor(size, command.args[2] || "regular");
		const width = context.measureText(command.args[0] || "").width;
		response.textContent = `Browser estimate: ${width.toFixed(1)} px (BDFD metrics may differ).`;
		response.setAttribute("aria-live", "polite");
	}

	let hydrationFrames = 0;
	Promise.all([
		customElements.whenDefined("discord-message"),
		customElements.whenDefined("discord-attachment"),
	]).then(() => {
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
			const attachment = botMessage.querySelector("discord-attachment");
			if (!attachment) {
				console.error(`Discord attachment not found for ${pageName} preview.`);
				return;
			}
			if (!attachment.classList.contains("hydrated")) {
				if (hydrationFrames++ >= 60) {
					console.error(`Discord attachment did not hydrate for ${pageName} preview.`);
					return;
				}
				requestAnimationFrame(render);
				return;
			}
			showCanvasPreview(attachment);
		};
		requestAnimationFrame(render);
	});
})();
