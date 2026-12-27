// 三个 demo 的完整页面文档（原始 body + 各自配置编译出的 CSS），仅图片路径改为 /carousel/N/
export const carouselDocs = [`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>*, ::before, ::after {
  --tw-border-spacing-x: 0;
  --tw-border-spacing-y: 0;
  --tw-translate-x: 0;
  --tw-translate-y: 0;
  --tw-rotate: 0;
  --tw-skew-x: 0;
  --tw-skew-y: 0;
  --tw-scale-x: 1;
  --tw-scale-y: 1;
  --tw-pan-x:  ;
  --tw-pan-y:  ;
  --tw-pinch-zoom:  ;
  --tw-scroll-snap-strictness: proximity;
  --tw-gradient-from-position:  ;
  --tw-gradient-via-position:  ;
  --tw-gradient-to-position:  ;
  --tw-ordinal:  ;
  --tw-slashed-zero:  ;
  --tw-numeric-figure:  ;
  --tw-numeric-spacing:  ;
  --tw-numeric-fraction:  ;
  --tw-ring-inset:  ;
  --tw-ring-offset-width: 0px;
  --tw-ring-offset-color: #fff;
  --tw-ring-color: rgb(59 130 246 / 0.5);
  --tw-ring-offset-shadow: 0 0 #0000;
  --tw-ring-shadow: 0 0 #0000;
  --tw-shadow: 0 0 #0000;
  --tw-shadow-colored: 0 0 #0000;
  --tw-blur:  ;
  --tw-brightness:  ;
  --tw-contrast:  ;
  --tw-grayscale:  ;
  --tw-hue-rotate:  ;
  --tw-invert:  ;
  --tw-saturate:  ;
  --tw-sepia:  ;
  --tw-drop-shadow:  ;
  --tw-backdrop-blur:  ;
  --tw-backdrop-brightness:  ;
  --tw-backdrop-contrast:  ;
  --tw-backdrop-grayscale:  ;
  --tw-backdrop-hue-rotate:  ;
  --tw-backdrop-invert:  ;
  --tw-backdrop-opacity:  ;
  --tw-backdrop-saturate:  ;
  --tw-backdrop-sepia:  ;
  --tw-contain-size:  ;
  --tw-contain-layout:  ;
  --tw-contain-paint:  ;
  --tw-contain-style:  ;
}

::backdrop {
  --tw-border-spacing-x: 0;
  --tw-border-spacing-y: 0;
  --tw-translate-x: 0;
  --tw-translate-y: 0;
  --tw-rotate: 0;
  --tw-skew-x: 0;
  --tw-skew-y: 0;
  --tw-scale-x: 1;
  --tw-scale-y: 1;
  --tw-pan-x:  ;
  --tw-pan-y:  ;
  --tw-pinch-zoom:  ;
  --tw-scroll-snap-strictness: proximity;
  --tw-gradient-from-position:  ;
  --tw-gradient-via-position:  ;
  --tw-gradient-to-position:  ;
  --tw-ordinal:  ;
  --tw-slashed-zero:  ;
  --tw-numeric-figure:  ;
  --tw-numeric-spacing:  ;
  --tw-numeric-fraction:  ;
  --tw-ring-inset:  ;
  --tw-ring-offset-width: 0px;
  --tw-ring-offset-color: #fff;
  --tw-ring-color: rgb(59 130 246 / 0.5);
  --tw-ring-offset-shadow: 0 0 #0000;
  --tw-ring-shadow: 0 0 #0000;
  --tw-shadow: 0 0 #0000;
  --tw-shadow-colored: 0 0 #0000;
  --tw-blur:  ;
  --tw-brightness:  ;
  --tw-contrast:  ;
  --tw-grayscale:  ;
  --tw-hue-rotate:  ;
  --tw-invert:  ;
  --tw-saturate:  ;
  --tw-sepia:  ;
  --tw-drop-shadow:  ;
  --tw-backdrop-blur:  ;
  --tw-backdrop-brightness:  ;
  --tw-backdrop-contrast:  ;
  --tw-backdrop-grayscale:  ;
  --tw-backdrop-hue-rotate:  ;
  --tw-backdrop-invert:  ;
  --tw-backdrop-opacity:  ;
  --tw-backdrop-saturate:  ;
  --tw-backdrop-sepia:  ;
  --tw-contain-size:  ;
  --tw-contain-layout:  ;
  --tw-contain-paint:  ;
  --tw-contain-style:  ;
}

/*
! tailwindcss v3.4.17 | MIT License | https://tailwindcss.com
*/

/*
1. Prevent padding and border from affecting element width. (https://github.com/mozdevs/cssremedy/issues/4)
2. Allow adding a border to an element by just adding a border-width. (https://github.com/tailwindcss/tailwindcss/pull/116)
*/

*,
::before,
::after {
  box-sizing: border-box;
  /* 1 */
  border-width: 0;
  /* 2 */
  border-style: solid;
  /* 2 */
  border-color: #e5e7eb;
  /* 2 */
}

::before,
::after {
  --tw-content: '';
}

/*
1. Use a consistent sensible line-height in all browsers.
2. Prevent adjustments of font size after orientation changes in iOS.
3. Use a more readable tab size.
4. Use the user's configured \`sans\` font-family by default.
5. Use the user's configured \`sans\` font-feature-settings by default.
6. Use the user's configured \`sans\` font-variation-settings by default.
7. Disable tap highlights on iOS
*/

html,
:host {
  line-height: 1.5;
  /* 1 */
  -webkit-text-size-adjust: 100%;
  /* 2 */
  -moz-tab-size: 4;
  /* 3 */
  -o-tab-size: 4;
     tab-size: 4;
  /* 3 */
  font-family: Inter Variable, sans-serif;
  /* 4 */
  font-feature-settings: normal;
  /* 5 */
  font-variation-settings: normal;
  /* 6 */
  -webkit-tap-highlight-color: transparent;
  /* 7 */
}

/*
1. Remove the margin in all browsers.
2. Inherit line-height from \`html\` so users can set them as a class directly on the \`html\` element.
*/

body {
  margin: 0;
  /* 1 */
  line-height: inherit;
  /* 2 */
}

/*
1. Add the correct height in Firefox.
2. Correct the inheritance of border color in Firefox. (https://bugzilla.mozilla.org/show_bug.cgi?id=190655)
3. Ensure horizontal rules are visible by default.
*/

hr {
  height: 0;
  /* 1 */
  color: inherit;
  /* 2 */
  border-top-width: 1px;
  /* 3 */
}

/*
Add the correct text decoration in Chrome, Edge, and Safari.
*/

abbr:where([title]) {
  -webkit-text-decoration: underline dotted;
          text-decoration: underline dotted;
}

/*
Remove the default font size and weight for headings.
*/

h1,
h2,
h3,
h4,
h5,
h6 {
  font-size: inherit;
  font-weight: inherit;
}

/*
Reset links to optimize for opt-in styling instead of opt-out.
*/

a {
  color: inherit;
  text-decoration: inherit;
}

/*
Add the correct font weight in Edge and Safari.
*/

b,
strong {
  font-weight: bolder;
}

/*
1. Use the user's configured \`mono\` font-family by default.
2. Use the user's configured \`mono\` font-feature-settings by default.
3. Use the user's configured \`mono\` font-variation-settings by default.
4. Correct the odd \`em\` font sizing in all browsers.
*/

code,
kbd,
samp,
pre {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
  /* 1 */
  font-feature-settings: normal;
  /* 2 */
  font-variation-settings: normal;
  /* 3 */
  font-size: 1em;
  /* 4 */
}

/*
Add the correct font size in all browsers.
*/

small {
  font-size: 80%;
}

/*
Prevent \`sub\` and \`sup\` elements from affecting the line height in all browsers.
*/

sub,
sup {
  font-size: 75%;
  line-height: 0;
  position: relative;
  vertical-align: baseline;
}

sub {
  bottom: -0.25em;
}

sup {
  top: -0.5em;
}

/*
1. Remove text indentation from table contents in Chrome and Safari. (https://bugs.chromium.org/p/chromium/issues/detail?id=999088, https://bugs.webkit.org/show_bug.cgi?id=201297)
2. Correct table border color inheritance in all Chrome and Safari. (https://bugs.chromium.org/p/chromium/issues/detail?id=935729, https://bugs.webkit.org/show_bug.cgi?id=195016)
3. Remove gaps between table borders by default.
*/

table {
  text-indent: 0;
  /* 1 */
  border-color: inherit;
  /* 2 */
  border-collapse: collapse;
  /* 3 */
}

/*
1. Change the font styles in all browsers.
2. Remove the margin in Firefox and Safari.
3. Remove default padding in all browsers.
*/

button,
input,
optgroup,
select,
textarea {
  font-family: inherit;
  /* 1 */
  font-feature-settings: inherit;
  /* 1 */
  font-variation-settings: inherit;
  /* 1 */
  font-size: 100%;
  /* 1 */
  font-weight: inherit;
  /* 1 */
  line-height: inherit;
  /* 1 */
  letter-spacing: inherit;
  /* 1 */
  color: inherit;
  /* 1 */
  margin: 0;
  /* 2 */
  padding: 0;
  /* 3 */
}

/*
Remove the inheritance of text transform in Edge and Firefox.
*/

button,
select {
  text-transform: none;
}

/*
1. Correct the inability to style clickable types in iOS and Safari.
2. Remove default button styles.
*/

button,
input:where([type='button']),
input:where([type='reset']),
input:where([type='submit']) {
  -webkit-appearance: button;
  /* 1 */
  background-color: transparent;
  /* 2 */
  background-image: none;
  /* 2 */
}

/*
Use the modern Firefox focus style for all focusable elements.
*/

:-moz-focusring {
  outline: auto;
}

/*
Remove the additional \`:invalid\` styles in Firefox. (https://github.com/mozilla/gecko-dev/blob/2f9eacd9d3d995c937b4251a5557d95d494c9be1/layout/style/res/forms.css#L728-L737)
*/

:-moz-ui-invalid {
  box-shadow: none;
}

/*
Add the correct vertical alignment in Chrome and Firefox.
*/

progress {
  vertical-align: baseline;
}

/*
Correct the cursor style of increment and decrement buttons in Safari.
*/

::-webkit-inner-spin-button,
::-webkit-outer-spin-button {
  height: auto;
}

/*
1. Correct the odd appearance in Chrome and Safari.
2. Correct the outline style in Safari.
*/

[type='search'] {
  -webkit-appearance: textfield;
  /* 1 */
  outline-offset: -2px;
  /* 2 */
}

/*
Remove the inner padding in Chrome and Safari on macOS.
*/

::-webkit-search-decoration {
  -webkit-appearance: none;
}

/*
1. Correct the inability to style clickable types in iOS and Safari.
2. Change font properties to \`inherit\` in Safari.
*/

::-webkit-file-upload-button {
  -webkit-appearance: button;
  /* 1 */
  font: inherit;
  /* 2 */
}

/*
Add the correct display in Chrome and Safari.
*/

summary {
  display: list-item;
}

/*
Removes the default spacing and border for appropriate elements.
*/

blockquote,
dl,
dd,
h1,
h2,
h3,
h4,
h5,
h6,
hr,
figure,
p,
pre {
  margin: 0;
}

fieldset {
  margin: 0;
  padding: 0;
}

legend {
  padding: 0;
}

ol,
ul,
menu {
  list-style: none;
  margin: 0;
  padding: 0;
}

/*
Reset default styling for dialogs.
*/

dialog {
  padding: 0;
}

/*
Prevent resizing textareas horizontally by default.
*/

textarea {
  resize: vertical;
}

/*
1. Reset the default placeholder opacity in Firefox. (https://github.com/tailwindlabs/tailwindcss/issues/3300)
2. Set the default placeholder color to the user's configured gray 400 color.
*/

input::-moz-placeholder, textarea::-moz-placeholder {
  opacity: 1;
  /* 1 */
  color: #9ca3af;
  /* 2 */
}

input::placeholder,
textarea::placeholder {
  opacity: 1;
  /* 1 */
  color: #9ca3af;
  /* 2 */
}

/*
Set the default cursor for buttons.
*/

button,
[role="button"] {
  cursor: pointer;
}

/*
Make sure disabled buttons don't get the pointer cursor.
*/

:disabled {
  cursor: default;
}

/*
1. Make replaced elements \`display: block\` by default. (https://github.com/mozdevs/cssremedy/issues/14)
2. Add \`vertical-align: middle\` to align replaced elements more sensibly by default. (https://github.com/jensimmons/cssremedy/issues/14#issuecomment-634934210)
   This can trigger a poorly considered lint error in some tools but is included by design.
*/

img,
svg,
video,
canvas,
audio,
iframe,
embed,
object {
  display: block;
  /* 1 */
  vertical-align: middle;
  /* 2 */
}

/*
Constrain images and videos to the parent width and preserve their intrinsic aspect ratio. (https://github.com/mozdevs/cssremedy/issues/14)
*/

img,
video {
  max-width: 100%;
  height: auto;
}

/* Make elements with the HTML hidden attribute stay hidden by default */

[hidden]:where(:not([hidden="until-found"])) {
  display: none;
}

* {
  min-width: 0;
  min-height: 0;
}

:root {
  background: var(--color-bg);
}

a {
  font-weight: 500;
}

a:not(:hover,:focus-visible,[aria-current="page"]) {
  color: color-mix(in srgb, currentColor 60%, transparent);
}

/* Page loader */

:root[data-js][data-loading] body {
  &::before,
        &::after {
    content: '';
    position: absolute;
    z-index: 30;
  }
  &::before {
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: var(--color-bg);
  }
  &::after {
    top: 50%;
    left: 50%;
    width: 60px;
    height: 60px;
    margin: -30px 0 0 -30px;
    border-radius: 50%;
    opacity: 0.4;
    background: currentColor;
    animation: loaderAnim 0.7s linear infinite alternate forwards;
  }
}

@keyframes loaderAnim {
  to {
    opacity: 1;
    transform: scale3d(0.5,0.5,1);
  }
}

@keyframes grow {
  /* 0% {
            clip-path: inset(0 20% round 15cqw);
            transform: translateX(calc(100cqw - 50%)) scale(0);
        }
        18% {
            clip-path: inset(0 20% round 15cqw);
            transform: translateX(calc(100cqw - 50%)) scale(0.4);
        } */

  0% {
    clip-path: inset(0 25% round 35cqmin);
    transform: translateX(70%) scale(0.15);
  }

  58.75% {
    clip-path: inset(0 round 0);
    transform: none;
  }

  100% {
    transform: scale(1.5) translateX(-16%);
    /* display: none; */
  }
}

@keyframes page {
  0%, 100% {
    opacity: 0.5
  }

  58% {
    opacity: 1;
  }
}

@keyframes progress {
  from {
    transform: scaleX(calc(1/var(--slides)));
  }
}

@keyframes text {
  0%, 25% {
    opacity: 0;
  }

  50% {
    opacity: 1;
    transform: none;
  }

  75%, 100% {
    opacity: 0;
  }
}

@keyframes text-up {
  0%, 25% {
    opacity: 0.5;
    transform: translateY(105%);
  }

  50% {
    opacity: 1;
    transform: none;
  }

  75%, 100% {
    opacity: 0.5;
    transform: translateY(-105%);
  }
}

/* inter-cyrillic-ext-wght-normal */

@font-face {
  font-family: 'Inter Variable';

  font-style: normal;

  font-display: swap;

  font-weight: 100 900;

  src: url(./files/inter-cyrillic-ext-wght-normal.woff2) format('woff2-variations');

  unicode-range: U+0460-052F,U+1C80-1C8A,U+20B4,U+2DE0-2DFF,U+A640-A69F,U+FE2E-FE2F;
}

/* inter-cyrillic-wght-normal */

@font-face {
  font-family: 'Inter Variable';

  font-style: normal;

  font-display: swap;

  font-weight: 100 900;

  src: url(./files/inter-cyrillic-wght-normal.woff2) format('woff2-variations');

  unicode-range: U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116;
}

/* inter-greek-ext-wght-normal */

@font-face {
  font-family: 'Inter Variable';

  font-style: normal;

  font-display: swap;

  font-weight: 100 900;

  src: url(./files/inter-greek-ext-wght-normal.woff2) format('woff2-variations');

  unicode-range: U+1F00-1FFF;
}

/* inter-greek-wght-normal */

@font-face {
  font-family: 'Inter Variable';

  font-style: normal;

  font-display: swap;

  font-weight: 100 900;

  src: url(./files/inter-greek-wght-normal.woff2) format('woff2-variations');

  unicode-range: U+0370-0377,U+037A-037F,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03FF;
}

/* inter-vietnamese-wght-normal */

@font-face {
  font-family: 'Inter Variable';

  font-style: normal;

  font-display: swap;

  font-weight: 100 900;

  src: url(./files/inter-vietnamese-wght-normal.woff2) format('woff2-variations');

  unicode-range: U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB;
}

/* inter-latin-ext-wght-normal */

@font-face {
  font-family: 'Inter Variable';

  font-style: normal;

  font-display: swap;

  font-weight: 100 900;

  src: url(./files/inter-latin-ext-wght-normal.woff2) format('woff2-variations');

  unicode-range: U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF;
}

/* inter-latin-wght-normal */

@font-face {
  font-family: 'Inter Variable';

  font-style: normal;

  font-display: swap;

  font-weight: 100 900;

  src: url(./files/inter-latin-wght-normal.woff2) format('woff2-variations');

  unicode-range: U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;
}

/* cardo-latin-400-normal */

@font-face {
  font-family: 'Cardo';

  font-style: normal;

  font-display: swap;

  font-weight: 400;

  src: url(./files/cardo-latin-400-normal.woff2) format('woff2'), url(./files/cardo-latin-400-normal.woff) format('woff');
}

/* cardo-latin-400-italic */

@font-face {
  font-family: 'Cardo';

  font-style: italic;

  font-display: swap;

  font-weight: 400;

  src: url(./files/cardo-latin-400-italic.woff2) format('woff2'), url(./files/cardo-latin-400-italic.woff) format('woff');
}</style></head><body>
		<div class="@container min-h-screen relative isolate flex flex-col gap-8 supports-sda:pointer-events-none overflow-clip" style="timeline-scope: --scroller, --slide-1, --slide-2, --slide-3; --slides: 3;">
			<img class="absolute hidden supports-sda:block -z-20 inset-0 h-full w-full object-cover animate-grow" style="animation-timeline: --slide-1" src="/carousel/1/biker.jpg" />
			<img class="absolute hidden supports-sda:block -z-20 inset-0 h-full w-full object-cover animate-grow" style="animation-timeline: --slide-2" src="/carousel/1/bottle.jpg" />
			<img class="absolute hidden supports-sda:block -z-20 inset-0 h-full w-full object-cover animate-grow" style="animation-timeline: --slide-3" src="/carousel/1/helmet.jpg" />
			<div class="absolute hidden supports-sda:block -z-10 inset-0 h-full w-full overflow-x-auto snap-mandatory scroll-smooth snap-x scrollbar-hidden pointer-events-auto" style="scroll-timeline: --scroller x;">
				<div class="grid grid-flow-col auto-cols-[70cqw] pr-[30cqw] h-full w-fit">
					<div role="none" id="slide-1" class="snap-start" style="view-timeline: --slide-1 x;"></div>
					<div role="none" id="slide-2" class="snap-start" style="view-timeline: --slide-2 x;"></div>
					<div role="none" id="slide-3" class="snap-start" style="view-timeline: --slide-3 x;"></div>
				</div>
			</div>
			<header class="frame relative z-50 mx-7 flex max-lg:flex-col justify-between py-6 border-b gap-2 border-white/60 pointer-events-auto">
				<div class="whitespace-nowrap">
					<h1 class="font-bold inline align-middle">CSS-Only Carousels</h1>
					<a title="Read the article" href="https://tympanus.net/codrops/?p=75188">
						<svg class="h-3 ml-0.5 inline-block align-middle" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path fill-rule="evenodd" clip-rule="evenodd" d="M1.00006 0.25H11.7501V11H10.2501V2.81066L1.53039 11.5303L0.469727 10.4697L9.1894 1.75H1.00006V0.25Z" fill="currentColor"/>
						</svg>						
					</a>
				</div>
				<nav class="flex items-center gap-10">
					<a href="index.html" aria-current="page">Demo 1</a>
					<a href="index2.html">Demo 2</a>
					<a href="index3.html">Demo 3</a>
				</nav>
			</header>
			<div class="flex-1 px-7 relative hidden supports-sda:flex flex-col gap-[inherit]">
				<!-- Slides -->
				<div class="overlap w-[17rem]">
					<p class="animate-text translate-y-[50%] skew-y-[1.5deg]" style="animation-timeline: --slide-1; animation-range-start: 30cqw;">
						Move around your city safely and comfortably, while reducing your carbon footprint and helping to keep the air we breathe clean.
					</p>
					<p class="animate-text translate-y-[50%] skew-y-[1.5deg]" style="animation-timeline: --slide-2; animation-range-start: 30cqw;">
						Let’s do it responsibly and avoid having more plastic in the sea than fish. Take your refillable bottle with you and say no to plastic when drinking water.
					</p>
					<p class="animate-text translate-y-[50%] skew-y-[1.5deg]" style="animation-timeline: --slide-3; animation-range-start: 30cqw;">
						The Reflective Helmet seamlessly integrates reflective technology, ensuring visibility without drawing unnecessary attention. The perfect choice for the mindful cyclist.
					</p>
				</div>
				<!-- Indicator -->
				<div class="w-60 my-auto">
					<nav class="flex font-medium text-sm gap-5">
						<a href="#slide-1" class="animate-page !text-white pointer-events-auto" style="animation-timeline: --slide-1; animation-range-start: 30cqw;">01</a>
						<a href="#slide-2" class="animate-page !text-white pointer-events-auto" style="animation-timeline: --slide-2; animation-range-start: 30cqw;">02</a>
						<a href="#slide-3" class="animate-page !text-white pointer-events-auto" style="animation-timeline: --slide-3; animation-range-start: 30cqw;">03</a>
					</nav>
					<div class="bg-white/60 mt-2">
						<div class="bg-white h-0.5 animate-progress origin-left" style="animation-timeline: --scroller;"></div>
					</div>
				</div>
				<!-- Captions -->
				<div class="overlap items-end w-[31rem]">
					<div>
						<span class="block overflow-clip"><span class="block uppercase font-medium tracking-widest mb-4 animate-text-up" style="animation-timeline: --slide-1; animation-range-start: 30cqw;">Commuter Helmet</span></span>
						<p class="pb-7 font-serif text-8xl animate-text translate-y-[205%] skew-y-6" style="animation-timeline: --slide-1; animation-range-start: 30cqw;">Perfect for urban <em>riders</em></p>
					</div>
					<div>
						<span class="block overflow-clip"><span class="block uppercase font-medium tracking-widest mb-4 animate-text-up" style="animation-timeline: --slide-2; animation-range-start: 30cqw;">Smart bottle</span></span>
						<p class="pb-7 font-serif text-8xl animate-text translate-y-[205%] skew-y-6" style="animation-timeline: --slide-2; animation-range-start: 30cqw;">We're all <em>connected</em></p>
					</div>
					<div>
						<span class="block overflow-clip"><span class="block uppercase font-medium tracking-widest mb-4 animate-text-up" style="animation-timeline: --slide-3; animation-range-start: 30cqw;">Reflective Helmet</span></span>
						<p class="pb-7 font-serif text-8xl animate-text translate-y-[205%] skew-y-6" style="animation-timeline: --slide-3; animation-range-start: 30cqw;">Ready for <em>late nights</em></p>
					</div>
				</div>
				<a href="https://tympanus.net/Tutorials/Velvette/" class="max-lg:hidden absolute z-50 bottom-7 right-7 pointer-events-auto">Previous Demo</a>
			</div>
			<div class="supports-sda:hidden px-7 pb-7">
				Your browser does not support scroll-driven animations. See <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations">MDN</a> for browser compatibility tables.
			</div>
		</div>
	</body></html>`,`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>*, ::before, ::after {
  --tw-border-spacing-x: 0;
  --tw-border-spacing-y: 0;
  --tw-translate-x: 0;
  --tw-translate-y: 0;
  --tw-rotate: 0;
  --tw-skew-x: 0;
  --tw-skew-y: 0;
  --tw-scale-x: 1;
  --tw-scale-y: 1;
  --tw-pan-x:  ;
  --tw-pan-y:  ;
  --tw-pinch-zoom:  ;
  --tw-scroll-snap-strictness: proximity;
  --tw-gradient-from-position:  ;
  --tw-gradient-via-position:  ;
  --tw-gradient-to-position:  ;
  --tw-ordinal:  ;
  --tw-slashed-zero:  ;
  --tw-numeric-figure:  ;
  --tw-numeric-spacing:  ;
  --tw-numeric-fraction:  ;
  --tw-ring-inset:  ;
  --tw-ring-offset-width: 0px;
  --tw-ring-offset-color: #fff;
  --tw-ring-color: rgb(59 130 246 / 0.5);
  --tw-ring-offset-shadow: 0 0 #0000;
  --tw-ring-shadow: 0 0 #0000;
  --tw-shadow: 0 0 #0000;
  --tw-shadow-colored: 0 0 #0000;
  --tw-blur:  ;
  --tw-brightness:  ;
  --tw-contrast:  ;
  --tw-grayscale:  ;
  --tw-hue-rotate:  ;
  --tw-invert:  ;
  --tw-saturate:  ;
  --tw-sepia:  ;
  --tw-drop-shadow:  ;
  --tw-backdrop-blur:  ;
  --tw-backdrop-brightness:  ;
  --tw-backdrop-contrast:  ;
  --tw-backdrop-grayscale:  ;
  --tw-backdrop-hue-rotate:  ;
  --tw-backdrop-invert:  ;
  --tw-backdrop-opacity:  ;
  --tw-backdrop-saturate:  ;
  --tw-backdrop-sepia:  ;
  --tw-contain-size:  ;
  --tw-contain-layout:  ;
  --tw-contain-paint:  ;
  --tw-contain-style:  ;
}

::backdrop {
  --tw-border-spacing-x: 0;
  --tw-border-spacing-y: 0;
  --tw-translate-x: 0;
  --tw-translate-y: 0;
  --tw-rotate: 0;
  --tw-skew-x: 0;
  --tw-skew-y: 0;
  --tw-scale-x: 1;
  --tw-scale-y: 1;
  --tw-pan-x:  ;
  --tw-pan-y:  ;
  --tw-pinch-zoom:  ;
  --tw-scroll-snap-strictness: proximity;
  --tw-gradient-from-position:  ;
  --tw-gradient-via-position:  ;
  --tw-gradient-to-position:  ;
  --tw-ordinal:  ;
  --tw-slashed-zero:  ;
  --tw-numeric-figure:  ;
  --tw-numeric-spacing:  ;
  --tw-numeric-fraction:  ;
  --tw-ring-inset:  ;
  --tw-ring-offset-width: 0px;
  --tw-ring-offset-color: #fff;
  --tw-ring-color: rgb(59 130 246 / 0.5);
  --tw-ring-offset-shadow: 0 0 #0000;
  --tw-ring-shadow: 0 0 #0000;
  --tw-shadow: 0 0 #0000;
  --tw-shadow-colored: 0 0 #0000;
  --tw-blur:  ;
  --tw-brightness:  ;
  --tw-contrast:  ;
  --tw-grayscale:  ;
  --tw-hue-rotate:  ;
  --tw-invert:  ;
  --tw-saturate:  ;
  --tw-sepia:  ;
  --tw-drop-shadow:  ;
  --tw-backdrop-blur:  ;
  --tw-backdrop-brightness:  ;
  --tw-backdrop-contrast:  ;
  --tw-backdrop-grayscale:  ;
  --tw-backdrop-hue-rotate:  ;
  --tw-backdrop-invert:  ;
  --tw-backdrop-opacity:  ;
  --tw-backdrop-saturate:  ;
  --tw-backdrop-sepia:  ;
  --tw-contain-size:  ;
  --tw-contain-layout:  ;
  --tw-contain-paint:  ;
  --tw-contain-style:  ;
}

/*
! tailwindcss v3.4.17 | MIT License | https://tailwindcss.com
*/

/*
1. Prevent padding and border from affecting element width. (https://github.com/mozdevs/cssremedy/issues/4)
2. Allow adding a border to an element by just adding a border-width. (https://github.com/tailwindcss/tailwindcss/pull/116)
*/

*,
::before,
::after {
  box-sizing: border-box;
  /* 1 */
  border-width: 0;
  /* 2 */
  border-style: solid;
  /* 2 */
  border-color: #e5e7eb;
  /* 2 */
}

::before,
::after {
  --tw-content: '';
}

/*
1. Use a consistent sensible line-height in all browsers.
2. Prevent adjustments of font size after orientation changes in iOS.
3. Use a more readable tab size.
4. Use the user's configured \`sans\` font-family by default.
5. Use the user's configured \`sans\` font-feature-settings by default.
6. Use the user's configured \`sans\` font-variation-settings by default.
7. Disable tap highlights on iOS
*/

html,
:host {
  line-height: 1.5;
  /* 1 */
  -webkit-text-size-adjust: 100%;
  /* 2 */
  -moz-tab-size: 4;
  /* 3 */
  -o-tab-size: 4;
     tab-size: 4;
  /* 3 */
  font-family: Inter Variable, sans-serif;
  /* 4 */
  font-feature-settings: normal;
  /* 5 */
  font-variation-settings: normal;
  /* 6 */
  -webkit-tap-highlight-color: transparent;
  /* 7 */
}

/*
1. Remove the margin in all browsers.
2. Inherit line-height from \`html\` so users can set them as a class directly on the \`html\` element.
*/

body {
  margin: 0;
  /* 1 */
  line-height: inherit;
  /* 2 */
}

/*
1. Add the correct height in Firefox.
2. Correct the inheritance of border color in Firefox. (https://bugzilla.mozilla.org/show_bug.cgi?id=190655)
3. Ensure horizontal rules are visible by default.
*/

hr {
  height: 0;
  /* 1 */
  color: inherit;
  /* 2 */
  border-top-width: 1px;
  /* 3 */
}

/*
Add the correct text decoration in Chrome, Edge, and Safari.
*/

abbr:where([title]) {
  -webkit-text-decoration: underline dotted;
          text-decoration: underline dotted;
}

/*
Remove the default font size and weight for headings.
*/

h1,
h2,
h3,
h4,
h5,
h6 {
  font-size: inherit;
  font-weight: inherit;
}

/*
Reset links to optimize for opt-in styling instead of opt-out.
*/

a {
  color: inherit;
  text-decoration: inherit;
}

/*
Add the correct font weight in Edge and Safari.
*/

b,
strong {
  font-weight: bolder;
}

/*
1. Use the user's configured \`mono\` font-family by default.
2. Use the user's configured \`mono\` font-feature-settings by default.
3. Use the user's configured \`mono\` font-variation-settings by default.
4. Correct the odd \`em\` font sizing in all browsers.
*/

code,
kbd,
samp,
pre {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
  /* 1 */
  font-feature-settings: normal;
  /* 2 */
  font-variation-settings: normal;
  /* 3 */
  font-size: 1em;
  /* 4 */
}

/*
Add the correct font size in all browsers.
*/

small {
  font-size: 80%;
}

/*
Prevent \`sub\` and \`sup\` elements from affecting the line height in all browsers.
*/

sub,
sup {
  font-size: 75%;
  line-height: 0;
  position: relative;
  vertical-align: baseline;
}

sub {
  bottom: -0.25em;
}

sup {
  top: -0.5em;
}

/*
1. Remove text indentation from table contents in Chrome and Safari. (https://bugs.chromium.org/p/chromium/issues/detail?id=999088, https://bugs.webkit.org/show_bug.cgi?id=201297)
2. Correct table border color inheritance in all Chrome and Safari. (https://bugs.chromium.org/p/chromium/issues/detail?id=935729, https://bugs.webkit.org/show_bug.cgi?id=195016)
3. Remove gaps between table borders by default.
*/

table {
  text-indent: 0;
  /* 1 */
  border-color: inherit;
  /* 2 */
  border-collapse: collapse;
  /* 3 */
}

/*
1. Change the font styles in all browsers.
2. Remove the margin in Firefox and Safari.
3. Remove default padding in all browsers.
*/

button,
input,
optgroup,
select,
textarea {
  font-family: inherit;
  /* 1 */
  font-feature-settings: inherit;
  /* 1 */
  font-variation-settings: inherit;
  /* 1 */
  font-size: 100%;
  /* 1 */
  font-weight: inherit;
  /* 1 */
  line-height: inherit;
  /* 1 */
  letter-spacing: inherit;
  /* 1 */
  color: inherit;
  /* 1 */
  margin: 0;
  /* 2 */
  padding: 0;
  /* 3 */
}

/*
Remove the inheritance of text transform in Edge and Firefox.
*/

button,
select {
  text-transform: none;
}

/*
1. Correct the inability to style clickable types in iOS and Safari.
2. Remove default button styles.
*/

button,
input:where([type='button']),
input:where([type='reset']),
input:where([type='submit']) {
  -webkit-appearance: button;
  /* 1 */
  background-color: transparent;
  /* 2 */
  background-image: none;
  /* 2 */
}

/*
Use the modern Firefox focus style for all focusable elements.
*/

:-moz-focusring {
  outline: auto;
}

/*
Remove the additional \`:invalid\` styles in Firefox. (https://github.com/mozilla/gecko-dev/blob/2f9eacd9d3d995c937b4251a5557d95d494c9be1/layout/style/res/forms.css#L728-L737)
*/

:-moz-ui-invalid {
  box-shadow: none;
}

/*
Add the correct vertical alignment in Chrome and Firefox.
*/

progress {
  vertical-align: baseline;
}

/*
Correct the cursor style of increment and decrement buttons in Safari.
*/

::-webkit-inner-spin-button,
::-webkit-outer-spin-button {
  height: auto;
}

/*
1. Correct the odd appearance in Chrome and Safari.
2. Correct the outline style in Safari.
*/

[type='search'] {
  -webkit-appearance: textfield;
  /* 1 */
  outline-offset: -2px;
  /* 2 */
}

/*
Remove the inner padding in Chrome and Safari on macOS.
*/

::-webkit-search-decoration {
  -webkit-appearance: none;
}

/*
1. Correct the inability to style clickable types in iOS and Safari.
2. Change font properties to \`inherit\` in Safari.
*/

::-webkit-file-upload-button {
  -webkit-appearance: button;
  /* 1 */
  font: inherit;
  /* 2 */
}

/*
Add the correct display in Chrome and Safari.
*/

summary {
  display: list-item;
}

/*
Removes the default spacing and border for appropriate elements.
*/

blockquote,
dl,
dd,
h1,
h2,
h3,
h4,
h5,
h6,
hr,
figure,
p,
pre {
  margin: 0;
}

fieldset {
  margin: 0;
  padding: 0;
}

legend {
  padding: 0;
}

ol,
ul,
menu {
  list-style: none;
  margin: 0;
  padding: 0;
}

/*
Reset default styling for dialogs.
*/

dialog {
  padding: 0;
}

/*
Prevent resizing textareas horizontally by default.
*/

textarea {
  resize: vertical;
}

/*
1. Reset the default placeholder opacity in Firefox. (https://github.com/tailwindlabs/tailwindcss/issues/3300)
2. Set the default placeholder color to the user's configured gray 400 color.
*/

input::-moz-placeholder, textarea::-moz-placeholder {
  opacity: 1;
  /* 1 */
  color: #9ca3af;
  /* 2 */
}

input::placeholder,
textarea::placeholder {
  opacity: 1;
  /* 1 */
  color: #9ca3af;
  /* 2 */
}

/*
Set the default cursor for buttons.
*/

button,
[role="button"] {
  cursor: pointer;
}

/*
Make sure disabled buttons don't get the pointer cursor.
*/

:disabled {
  cursor: default;
}

/*
1. Make replaced elements \`display: block\` by default. (https://github.com/mozdevs/cssremedy/issues/14)
2. Add \`vertical-align: middle\` to align replaced elements more sensibly by default. (https://github.com/jensimmons/cssremedy/issues/14#issuecomment-634934210)
   This can trigger a poorly considered lint error in some tools but is included by design.
*/

img,
svg,
video,
canvas,
audio,
iframe,
embed,
object {
  display: block;
  /* 1 */
  vertical-align: middle;
  /* 2 */
}

/*
Constrain images and videos to the parent width and preserve their intrinsic aspect ratio. (https://github.com/mozdevs/cssremedy/issues/14)
*/

img,
video {
  max-width: 100%;
  height: auto;
}

/* Make elements with the HTML hidden attribute stay hidden by default */

[hidden]:where(:not([hidden="until-found"])) {
  display: none;
}

* {
  min-width: 0;
  min-height: 0;
}

:root {
  background: var(--color-bg);
}

a {
  font-weight: 500;
}

a:not(:hover,:focus-visible,[aria-current="page"]) {
  color: color-mix(in srgb, currentColor 60%, transparent);
}

/* Page loader */

:root[data-js][data-loading] body {
  &::before,
        &::after {
    content: '';
    position: absolute;
    z-index: 30;
  }
  &::before {
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: var(--color-bg);
  }
  &::after {
    top: 50%;
    left: 50%;
    width: 60px;
    height: 60px;
    margin: -30px 0 0 -30px;
    border-radius: 50%;
    opacity: 0.4;
    background: currentColor;
    animation: loaderAnim 0.7s linear infinite alternate forwards;
  }
}

@keyframes loaderAnim {
  to {
    opacity: 1;
    transform: scale3d(0.5,0.5,1);
  }
}

@keyframes bottle {
  0% {
    transform: scale(0.65)
  }

  50% {
    transform: translateY(3rem);
  }

  100% {
    transform: scale(0.65);
  }
}

@keyframes bottle-lg {
  0% {
    transform: scale(0.65)
  }

  50% {
    transform: translateY(3rem);
  }

  100% {
    transform: scale(0.65) translateX(-40%);
  }
}

@keyframes bg {
  0% {
    opacity: 0;
    transform: scale(1.2)
  }

  50% {
    opacity: 1;
    transform: none
  }

  100% {
    transform: scale(0.8)
  }
}

@keyframes page {
  0%, 100% {
    opacity: 0.5
  }

  58% {
    opacity: 1;
  }
}

@keyframes progress {
  100% {
    transform: translateY(calc((var(--slides) - 1) * -100%));
  }
}

@keyframes fade {
  0% {
    opacity: 0
  }

  50% {
    opacity: 1
  }
}

@keyframes text {
  0%, 25% {
    opacity: 0;
    transform: translateX(50%);
  }

  50% {
    opacity: 1;
    transform: none;
  }

  75%, 100% {
    opacity: 0;
    transform: translateX(-50%);
  }
}

@keyframes text-lg {
  0%, 40% {
    opacity: 0;
    transform: translateX(50%);
  }

  50% {
    opacity: 1;
    transform: none;
  }

  60%, 100% {
    opacity: 0;
    transform: translateX(-50%);
  }
}

@keyframes text-3xl {
  0%, 25% {
    opacity: 0;
    transform: translateX(calc(25cqw + 50%));
  }

  50% {
    opacity: 1;
    transform: none;
  }

  75%, 100% {
    opacity: 0;
    transform: translateX(calc(-50% - 25cqw));
  }
}

/* inter-cyrillic-ext-wght-normal */

@font-face {
  font-family: 'Inter Variable';

  font-style: normal;

  font-display: swap;

  font-weight: 100 900;

  src: url(./files/inter-cyrillic-ext-wght-normal.woff2) format('woff2-variations');

  unicode-range: U+0460-052F,U+1C80-1C8A,U+20B4,U+2DE0-2DFF,U+A640-A69F,U+FE2E-FE2F;
}

/* inter-cyrillic-wght-normal */

@font-face {
  font-family: 'Inter Variable';

  font-style: normal;

  font-display: swap;

  font-weight: 100 900;

  src: url(./files/inter-cyrillic-wght-normal.woff2) format('woff2-variations');

  unicode-range: U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116;
}

/* inter-greek-ext-wght-normal */

@font-face {
  font-family: 'Inter Variable';

  font-style: normal;

  font-display: swap;

  font-weight: 100 900;

  src: url(./files/inter-greek-ext-wght-normal.woff2) format('woff2-variations');

  unicode-range: U+1F00-1FFF;
}

/* inter-greek-wght-normal */

@font-face {
  font-family: 'Inter Variable';

  font-style: normal;

  font-display: swap;

  font-weight: 100 900;

  src: url(./files/inter-greek-wght-normal.woff2) format('woff2-variations');

  unicode-range: U+0370-0377,U+037A-037F,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03FF;
}

/* inter-vietnamese-wght-normal */

@font-face {
  font-family: 'Inter Variable';

  font-style: normal;

  font-display: swap;

  font-weight: 100 900;

  src: url(./files/inter-vietnamese-wght-normal.woff2) format('woff2-variations');

  unicode-range: U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB;
}

/* inter-latin-ext-wght-normal */

@font-face {
  font-family: 'Inter Variable';

  font-style: normal;

  font-display: swap;

  font-weight: 100 900;

  src: url(./files/inter-latin-ext-wght-normal.woff2) format('woff2-variations');

  unicode-range: U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF;
}

/* inter-latin-wght-normal */

@font-face {
  font-family: 'Inter Variable';

  font-style: normal;

  font-display: swap;

  font-weight: 100 900;

  src: url(./files/inter-latin-wght-normal.woff2) format('woff2-variations');

  unicode-range: U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;
}

/* cardo-latin-400-normal */

@font-face {
  font-family: 'Cardo';

  font-style: normal;

  font-display: swap;

  font-weight: 400;

  src: url(./files/cardo-latin-400-normal.woff2) format('woff2'), url(./files/cardo-latin-400-normal.woff) format('woff');
}

/* cardo-latin-400-italic */

@font-face {
  font-family: 'Cardo';

  font-style: italic;

  font-display: swap;

  font-weight: 400;

  src: url(./files/cardo-latin-400-italic.woff2) format('woff2'), url(./files/cardo-latin-400-italic.woff) format('woff');
}</style></head><body>
	<div class="@container min-h-screen relative isolate flex flex-col supports-sda:pointer-events-none overflow-clip" style="timeline-scope: --scroller, --slide-1, --slide-2, --slide-3; --slides: 3;">
		<div class="absolute bg-[#EDC089] -z-20 inset-0 h-full w-full animate-fade" style="animation-timeline: --slide-2"></div>
		<div class="absolute bg-[#B6D6C9] -z-20 inset-0 h-full w-full animate-fade" style="animation-timeline: --slide-3"></div>
		<header class="frame mx-7 relative z-50 flex max-lg:flex-col justify-between py-6 border-b gap-2 border-black/20 pointer-events-auto">
			<div class="whitespace-nowrap">
				<h1 class="font-bold inline align-middle">CSS-Only Carousels</h1>
				<a title="Read the article" href="https://tympanus.net/codrops/?p=75188">
					<svg class="h-3 ml-0.5 inline-block align-middle" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path fill-rule="evenodd" clip-rule="evenodd" d="M1.00006 0.25H11.7501V11H10.2501V2.81066L1.53039 11.5303L0.469727 10.4697L9.1894 1.75H1.00006V0.25Z" fill="currentColor"/>
					</svg>						
				</a>
			</div>
			<nav class="flex items-center gap-10">
				<a href="index.html">Demo 1</a>
				<a href="index2.html" aria-current="page">Demo 2</a>
				<a href="index3.html">Demo 3</a>
			</nav>
		</header>
		<main class="lg:max-h-[1000px] hidden supports-sda:flex flex-1 py-14 lg:pb-9 relative flex-col">
			<div class="max-lg:relative lg:contents">
				<div class="rounded-full -z-10 absolute top-0 lg:top-14 left-1/2 -translate-x-1/2 h-3/4 aspect-[3/4] overflow-clip">
					<img class="object-cover animate-bg -left-[25%] -top-[25%] absolute size-[150%] max-w-none" style="animation-timeline: --slide-1" src="/carousel/2/beach.jpg" role="presentation" alt="" />
					<img class="object-cover object-left-top animate-bg -left-[25%] -top-[25%] absolute size-[150%] max-w-none" style="animation-timeline: --slide-2" src="/carousel/2/savanna.jpg" role="presentation" alt="" />
					<img class="object-cover animate-bg object-top -left-[25%] -top-[25%] absolute size-[150%] max-w-none" style="animation-timeline: --slide-3" src="/carousel/2/glacier.jpg" role="presentation" alt="" />
				</div>
				<div class="lg:absolute -z-10 inset-0 h-full w-full overflow-x-auto snap-mandatory scroll-smooth snap-x scrollbar-hidden pointer-events-auto" style="scroll-timeline: --scroller x;">
					<div class="grid grid-flow-col auto-cols-[50cqw] px-[25cqw] lg:h-full w-fit">
						<div class="snap-center overflow-hidden max-lg:pb-[3rem] flex items-center justify-center" style="view-timeline: --slide-1 x; view-timeline-inset: 25cqw">
							<img class="animate-bottle lg:h-4/5 object-contain" style="animation-timeline: --slide-1;" src="/carousel/2/abyss.png" alt="White water bottle" />
						</div>
						<div class="snap-center overflow-hidden max-lg:pb-[3rem] flex items-center justify-center" style="view-timeline: --slide-2 x; view-timeline-inset: 25cqw">
							<img class="animate-bottle lg:h-4/5 object-contain" style="animation-timeline: --slide-2;" src="/carousel/2/black.png" alt="White water bottle" />
						</div>
						<div class="snap-center overflow-hidden max-lg:pb-[3rem] flex items-center justify-center" style="view-timeline: --slide-3 x; view-timeline-inset: 25cqw">
							<img class="animate-bottle lg:h-4/5 object-contain" style="animation-timeline: --slide-3;" src="/carousel/2/white.png" alt="White water bottle" />
						</div>
					</div>
				</div>
			</div>
			<!-- Indicator -->
			<span class="flex font-semibold absolute top-14 right-7">
				<span class="overflow-y-clip mr-[0.5em]">
					<span class="animate-progress overlap justify-items-end" aria-hidden="true" style="animation-timeline: --scroller">
						<span>01</span>
						<span class="translate-y-[100%]">02</span>
						<span class="translate-y-[200%]">03</span>
					</span>
				</span>
				/
				03
			</span>
			<!-- Text -->
			<div class="px-7 max-lg:mt-10 flex flex-col items-center lg:items-start flex-1 max-lg:text-center lg:w-[29rem]">
				<h2 class="uppercase font-semibold tracking-widest mb-6 whitespace-nowrap">Closca Bottle Wave</h1>
				<!-- Slides -->
				<div class="overlap flex-1 max-lg:items-start max-lg:justify-center max-lg:max-w-[36rem] lg:max-xl:max-w-[25cqw]">
					<div class="flex flex-col items-center lg:items-start">
						<h3 class="animate-text font-serif text-7xl lg:text-9xl w-fit" style="animation-timeline: --slide-1;">Abyss</h3>
						<p class="animate-text font-serif text-4xl lg:text-5xl mt-2 mb-auto w-3/4" style="animation-timeline: --slide-1;">$39.90</p>
						<p class="max-lg:hidden font-serif text-3xl italic animate-text my-4" style="animation-timeline: --slide-1;">By 2050, there could be more plastic in our oceans than fish.</p>
						<p class="max-lg:hidden animate-text text-pr" style="animation-timeline: --slide-1;">Plastic pollution injures more than 100,000 marine animals every year. It takes around 450 years for one plastic bottle to decompose.</p>
						<a href="https://closca.com" class="animate-text group pointer-events-auto inline-flex gap-4 items-center !text-current mt-6" style="animation-timeline: --slide-1;">
							<span class="font-semibold">Shop Now</span>
							<svg class="w-6 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 11" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path fill-rule="evenodd" clip-rule="evenodd" d="M18.5303 0.469727L23.5607 5.50006L18.5303 10.5304L17.4697 9.46973L20.6893 6.25006H0.5V4.75006H20.6893L17.4697 1.53039L18.5303 0.469727Z" fill="currentColor"/>
							</svg>																				
						</a>
					</div>
					<div class="flex flex-col items-center lg:items-start">
						<h3 class="animate-text font-serif text-7xl lg:text-9xl w-fit" style="animation-timeline: --slide-2;">Black</h3>
						<p class="animate-text font-serif text-4xl lg:text-5xl mt-2 mb-auto w-3/4" style="animation-timeline: --slide-2;">$39.90</p>
						<p class="max-lg:hidden font-serif text-3xl italic animate-text my-4" style="animation-timeline: --slide-2;">The area affected by desertification is approx 11x India's size.</p>
						<p class="max-lg:hidden animate-text text-pretty" style="animation-timeline: --slide-2;">Every minute, over a million plastic bottles are manufactured, and only 9% of them will have a second life.</p>
						<a href="https://closca.com" class="animate-text group pointer-events-auto inline-flex gap-4 items-center !text-current mt-6" style="animation-timeline: --slide-2;">
							<span class="font-semibold">Shop Now</span>
							<svg class="w-6 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 11" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path fill-rule="evenodd" clip-rule="evenodd" d="M18.5303 0.469727L23.5607 5.50006L18.5303 10.5304L17.4697 9.46973L20.6893 6.25006H0.5V4.75006H20.6893L17.4697 1.53039L18.5303 0.469727Z" fill="currentColor"/>
							</svg>																			
						</a>
					</div>
					<div class="flex flex-col items-center lg:items-start">
						<h3 class="animate-text font-serif text-7xl lg:text-9xl w-fit" style="animation-timeline: --slide-3;">White</h3>
						<p class="animate-text font-serif text-4xl lg:text-5xl mt-2 mb-auto w-3/4" style="animation-timeline: --slide-3;">$39.90</p>
						<p class="max-lg:hidden font-serif text-3xl italic animate-text my-4" style="animation-timeline: --slide-3;">By 2050, there could be more plastic in our oceans than fish.</p>
						<p class="max-lg:hidden animate-text text-pretty" style="animation-timeline: --slide-3;">Every time you fill your bottle, you save 82.8 grams of CO2 and 12 grams of plastic.</p>
						<a href="https://closca.com" class="animate-text group pointer-events-auto inline-flex gap-4 items-center !text-current mt-6" style="animation-timeline: --slide-3;">
							<span class="font-semibold">Shop Now</span>
							<svg class="w-6 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 11" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path fill-rule="evenodd" clip-rule="evenodd" d="M18.5303 0.469727L23.5607 5.50006L18.5303 10.5304L17.4697 9.46973L20.6893 6.25006H0.5V4.75006H20.6893L17.4697 1.53039L18.5303 0.469727Z" fill="currentColor"/>
							</svg>																				
						</a>
					</div>
				</div>
			</div>
			<a href="https://tympanus.net/Tutorials/Velvette/" class="max-lg:hidden absolute z-50 bottom-7 right-7 pointer-events-auto">Previous Demo</a>
		</main>
		<div class="supports-sda:hidden p-7">
			Your browser does not support scroll-driven animations. See <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations">MDN</a> for browser compatibility tables.
		</div>
	</div>
</body></html>`,`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>*, ::before, ::after {
  --tw-border-spacing-x: 0;
  --tw-border-spacing-y: 0;
  --tw-translate-x: 0;
  --tw-translate-y: 0;
  --tw-rotate: 0;
  --tw-skew-x: 0;
  --tw-skew-y: 0;
  --tw-scale-x: 1;
  --tw-scale-y: 1;
  --tw-pan-x:  ;
  --tw-pan-y:  ;
  --tw-pinch-zoom:  ;
  --tw-scroll-snap-strictness: proximity;
  --tw-gradient-from-position:  ;
  --tw-gradient-via-position:  ;
  --tw-gradient-to-position:  ;
  --tw-ordinal:  ;
  --tw-slashed-zero:  ;
  --tw-numeric-figure:  ;
  --tw-numeric-spacing:  ;
  --tw-numeric-fraction:  ;
  --tw-ring-inset:  ;
  --tw-ring-offset-width: 0px;
  --tw-ring-offset-color: #fff;
  --tw-ring-color: rgb(59 130 246 / 0.5);
  --tw-ring-offset-shadow: 0 0 #0000;
  --tw-ring-shadow: 0 0 #0000;
  --tw-shadow: 0 0 #0000;
  --tw-shadow-colored: 0 0 #0000;
  --tw-blur:  ;
  --tw-brightness:  ;
  --tw-contrast:  ;
  --tw-grayscale:  ;
  --tw-hue-rotate:  ;
  --tw-invert:  ;
  --tw-saturate:  ;
  --tw-sepia:  ;
  --tw-drop-shadow:  ;
  --tw-backdrop-blur:  ;
  --tw-backdrop-brightness:  ;
  --tw-backdrop-contrast:  ;
  --tw-backdrop-grayscale:  ;
  --tw-backdrop-hue-rotate:  ;
  --tw-backdrop-invert:  ;
  --tw-backdrop-opacity:  ;
  --tw-backdrop-saturate:  ;
  --tw-backdrop-sepia:  ;
  --tw-contain-size:  ;
  --tw-contain-layout:  ;
  --tw-contain-paint:  ;
  --tw-contain-style:  ;
}

::backdrop {
  --tw-border-spacing-x: 0;
  --tw-border-spacing-y: 0;
  --tw-translate-x: 0;
  --tw-translate-y: 0;
  --tw-rotate: 0;
  --tw-skew-x: 0;
  --tw-skew-y: 0;
  --tw-scale-x: 1;
  --tw-scale-y: 1;
  --tw-pan-x:  ;
  --tw-pan-y:  ;
  --tw-pinch-zoom:  ;
  --tw-scroll-snap-strictness: proximity;
  --tw-gradient-from-position:  ;
  --tw-gradient-via-position:  ;
  --tw-gradient-to-position:  ;
  --tw-ordinal:  ;
  --tw-slashed-zero:  ;
  --tw-numeric-figure:  ;
  --tw-numeric-spacing:  ;
  --tw-numeric-fraction:  ;
  --tw-ring-inset:  ;
  --tw-ring-offset-width: 0px;
  --tw-ring-offset-color: #fff;
  --tw-ring-color: rgb(59 130 246 / 0.5);
  --tw-ring-offset-shadow: 0 0 #0000;
  --tw-ring-shadow: 0 0 #0000;
  --tw-shadow: 0 0 #0000;
  --tw-shadow-colored: 0 0 #0000;
  --tw-blur:  ;
  --tw-brightness:  ;
  --tw-contrast:  ;
  --tw-grayscale:  ;
  --tw-hue-rotate:  ;
  --tw-invert:  ;
  --tw-saturate:  ;
  --tw-sepia:  ;
  --tw-drop-shadow:  ;
  --tw-backdrop-blur:  ;
  --tw-backdrop-brightness:  ;
  --tw-backdrop-contrast:  ;
  --tw-backdrop-grayscale:  ;
  --tw-backdrop-hue-rotate:  ;
  --tw-backdrop-invert:  ;
  --tw-backdrop-opacity:  ;
  --tw-backdrop-saturate:  ;
  --tw-backdrop-sepia:  ;
  --tw-contain-size:  ;
  --tw-contain-layout:  ;
  --tw-contain-paint:  ;
  --tw-contain-style:  ;
}

/*
! tailwindcss v3.4.17 | MIT License | https://tailwindcss.com
*/

/*
1. Prevent padding and border from affecting element width. (https://github.com/mozdevs/cssremedy/issues/4)
2. Allow adding a border to an element by just adding a border-width. (https://github.com/tailwindcss/tailwindcss/pull/116)
*/

*,
::before,
::after {
  box-sizing: border-box;
  /* 1 */
  border-width: 0;
  /* 2 */
  border-style: solid;
  /* 2 */
  border-color: #e5e7eb;
  /* 2 */
}

::before,
::after {
  --tw-content: '';
}

/*
1. Use a consistent sensible line-height in all browsers.
2. Prevent adjustments of font size after orientation changes in iOS.
3. Use a more readable tab size.
4. Use the user's configured \`sans\` font-family by default.
5. Use the user's configured \`sans\` font-feature-settings by default.
6. Use the user's configured \`sans\` font-variation-settings by default.
7. Disable tap highlights on iOS
*/

html,
:host {
  line-height: 1.5;
  /* 1 */
  -webkit-text-size-adjust: 100%;
  /* 2 */
  -moz-tab-size: 4;
  /* 3 */
  -o-tab-size: 4;
     tab-size: 4;
  /* 3 */
  font-family: Inter Variable, sans-serif;
  /* 4 */
  font-feature-settings: normal;
  /* 5 */
  font-variation-settings: normal;
  /* 6 */
  -webkit-tap-highlight-color: transparent;
  /* 7 */
}

/*
1. Remove the margin in all browsers.
2. Inherit line-height from \`html\` so users can set them as a class directly on the \`html\` element.
*/

body {
  margin: 0;
  /* 1 */
  line-height: inherit;
  /* 2 */
}

/*
1. Add the correct height in Firefox.
2. Correct the inheritance of border color in Firefox. (https://bugzilla.mozilla.org/show_bug.cgi?id=190655)
3. Ensure horizontal rules are visible by default.
*/

hr {
  height: 0;
  /* 1 */
  color: inherit;
  /* 2 */
  border-top-width: 1px;
  /* 3 */
}

/*
Add the correct text decoration in Chrome, Edge, and Safari.
*/

abbr:where([title]) {
  -webkit-text-decoration: underline dotted;
          text-decoration: underline dotted;
}

/*
Remove the default font size and weight for headings.
*/

h1,
h2,
h3,
h4,
h5,
h6 {
  font-size: inherit;
  font-weight: inherit;
}

/*
Reset links to optimize for opt-in styling instead of opt-out.
*/

a {
  color: inherit;
  text-decoration: inherit;
}

/*
Add the correct font weight in Edge and Safari.
*/

b,
strong {
  font-weight: bolder;
}

/*
1. Use the user's configured \`mono\` font-family by default.
2. Use the user's configured \`mono\` font-feature-settings by default.
3. Use the user's configured \`mono\` font-variation-settings by default.
4. Correct the odd \`em\` font sizing in all browsers.
*/

code,
kbd,
samp,
pre {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
  /* 1 */
  font-feature-settings: normal;
  /* 2 */
  font-variation-settings: normal;
  /* 3 */
  font-size: 1em;
  /* 4 */
}

/*
Add the correct font size in all browsers.
*/

small {
  font-size: 80%;
}

/*
Prevent \`sub\` and \`sup\` elements from affecting the line height in all browsers.
*/

sub,
sup {
  font-size: 75%;
  line-height: 0;
  position: relative;
  vertical-align: baseline;
}

sub {
  bottom: -0.25em;
}

sup {
  top: -0.5em;
}

/*
1. Remove text indentation from table contents in Chrome and Safari. (https://bugs.chromium.org/p/chromium/issues/detail?id=999088, https://bugs.webkit.org/show_bug.cgi?id=201297)
2. Correct table border color inheritance in all Chrome and Safari. (https://bugs.chromium.org/p/chromium/issues/detail?id=935729, https://bugs.webkit.org/show_bug.cgi?id=195016)
3. Remove gaps between table borders by default.
*/

table {
  text-indent: 0;
  /* 1 */
  border-color: inherit;
  /* 2 */
  border-collapse: collapse;
  /* 3 */
}

/*
1. Change the font styles in all browsers.
2. Remove the margin in Firefox and Safari.
3. Remove default padding in all browsers.
*/

button,
input,
optgroup,
select,
textarea {
  font-family: inherit;
  /* 1 */
  font-feature-settings: inherit;
  /* 1 */
  font-variation-settings: inherit;
  /* 1 */
  font-size: 100%;
  /* 1 */
  font-weight: inherit;
  /* 1 */
  line-height: inherit;
  /* 1 */
  letter-spacing: inherit;
  /* 1 */
  color: inherit;
  /* 1 */
  margin: 0;
  /* 2 */
  padding: 0;
  /* 3 */
}

/*
Remove the inheritance of text transform in Edge and Firefox.
*/

button,
select {
  text-transform: none;
}

/*
1. Correct the inability to style clickable types in iOS and Safari.
2. Remove default button styles.
*/

button,
input:where([type='button']),
input:where([type='reset']),
input:where([type='submit']) {
  -webkit-appearance: button;
  /* 1 */
  background-color: transparent;
  /* 2 */
  background-image: none;
  /* 2 */
}

/*
Use the modern Firefox focus style for all focusable elements.
*/

:-moz-focusring {
  outline: auto;
}

/*
Remove the additional \`:invalid\` styles in Firefox. (https://github.com/mozilla/gecko-dev/blob/2f9eacd9d3d995c937b4251a5557d95d494c9be1/layout/style/res/forms.css#L728-L737)
*/

:-moz-ui-invalid {
  box-shadow: none;
}

/*
Add the correct vertical alignment in Chrome and Firefox.
*/

progress {
  vertical-align: baseline;
}

/*
Correct the cursor style of increment and decrement buttons in Safari.
*/

::-webkit-inner-spin-button,
::-webkit-outer-spin-button {
  height: auto;
}

/*
1. Correct the odd appearance in Chrome and Safari.
2. Correct the outline style in Safari.
*/

[type='search'] {
  -webkit-appearance: textfield;
  /* 1 */
  outline-offset: -2px;
  /* 2 */
}

/*
Remove the inner padding in Chrome and Safari on macOS.
*/

::-webkit-search-decoration {
  -webkit-appearance: none;
}

/*
1. Correct the inability to style clickable types in iOS and Safari.
2. Change font properties to \`inherit\` in Safari.
*/

::-webkit-file-upload-button {
  -webkit-appearance: button;
  /* 1 */
  font: inherit;
  /* 2 */
}

/*
Add the correct display in Chrome and Safari.
*/

summary {
  display: list-item;
}

/*
Removes the default spacing and border for appropriate elements.
*/

blockquote,
dl,
dd,
h1,
h2,
h3,
h4,
h5,
h6,
hr,
figure,
p,
pre {
  margin: 0;
}

fieldset {
  margin: 0;
  padding: 0;
}

legend {
  padding: 0;
}

ol,
ul,
menu {
  list-style: none;
  margin: 0;
  padding: 0;
}

/*
Reset default styling for dialogs.
*/

dialog {
  padding: 0;
}

/*
Prevent resizing textareas horizontally by default.
*/

textarea {
  resize: vertical;
}

/*
1. Reset the default placeholder opacity in Firefox. (https://github.com/tailwindlabs/tailwindcss/issues/3300)
2. Set the default placeholder color to the user's configured gray 400 color.
*/

input::-moz-placeholder, textarea::-moz-placeholder {
  opacity: 1;
  /* 1 */
  color: #9ca3af;
  /* 2 */
}

input::placeholder,
textarea::placeholder {
  opacity: 1;
  /* 1 */
  color: #9ca3af;
  /* 2 */
}

/*
Set the default cursor for buttons.
*/

button,
[role="button"] {
  cursor: pointer;
}

/*
Make sure disabled buttons don't get the pointer cursor.
*/

:disabled {
  cursor: default;
}

/*
1. Make replaced elements \`display: block\` by default. (https://github.com/mozdevs/cssremedy/issues/14)
2. Add \`vertical-align: middle\` to align replaced elements more sensibly by default. (https://github.com/jensimmons/cssremedy/issues/14#issuecomment-634934210)
   This can trigger a poorly considered lint error in some tools but is included by design.
*/

img,
svg,
video,
canvas,
audio,
iframe,
embed,
object {
  display: block;
  /* 1 */
  vertical-align: middle;
  /* 2 */
}

/*
Constrain images and videos to the parent width and preserve their intrinsic aspect ratio. (https://github.com/mozdevs/cssremedy/issues/14)
*/

img,
video {
  max-width: 100%;
  height: auto;
}

/* Make elements with the HTML hidden attribute stay hidden by default */

[hidden]:where(:not([hidden="until-found"])) {
  display: none;
}

* {
  min-width: 0;
  min-height: 0;
}

:root {
  background: var(--color-bg);
}

a {
  font-weight: 500;
}

a:not(:hover,:focus-visible,[aria-current="page"]) {
  color: color-mix(in srgb, currentColor 60%, transparent);
}

/* Page loader */

:root[data-js][data-loading] body {
  &::before,
        &::after {
    content: '';
    position: absolute;
    z-index: 30;
  }
  &::before {
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: var(--color-bg);
  }
  &::after {
    top: 50%;
    left: 50%;
    width: 60px;
    height: 60px;
    margin: -30px 0 0 -30px;
    border-radius: 50%;
    opacity: 0.4;
    background: currentColor;
    animation: loaderAnim 0.7s linear infinite alternate forwards;
  }
}

@keyframes loaderAnim {
  to {
    opacity: 1;
    transform: scale3d(0.5,0.5,1);
  }
}

@keyframes captions {
  100% {
    transform: translateY(calc((var(--slides) - 1)/var(--slides) * -100%));
  }
}

@keyframes fade-out {
  50% {
    opacity: 1;
  }

  100% {
    opacity: 0
  }
}

@keyframes first {
  50% {
    transform: rotate(-5deg);
  }

  100% {
    transform: rotate(-22deg) translateX(-120%);
  }
}

@keyframes second {
  50% {
    transform: rotate(5deg)
  }
}

@keyframes third {
  50% {
    transform: rotate(-9deg)
  }
}

@keyframes fourth {
  50% {
    transform: rotate(9.5deg)
  }
}

@keyframes fifth {
  50% {
    transform: rotate(9.5deg)
  }
}

@keyframes sixth {
  50% {
    transform: rotate(9.5deg)
  }
}

@keyframes text-up {
  0% {
    opacity: 0.5;
    transform: translateY(105%);
  }

  50% {
    opacity: 1;
    transform: none;
  }

  100% {
    opacity: 0.5;
    transform: translateY(-105%);
  }
}

@keyframes fade {
  0% {
    opacity: 0
  }

  50% {
    opacity: 1
  }
}

@keyframes indicator {
  100% {
    transform: translateY(calc((var(--slides) - 1) * -100%));
  }
}

@keyframes progress {
  from {
    transform: scaleY(calc(1/var(--slides)));
  }
}

@keyframes adjust-pos {
  to {
    --scroll-position: 1;
    --scroll-position-delayed: 1;
  }
}

/* inter-cyrillic-ext-wght-normal */

@font-face {
  font-family: 'Inter Variable';

  font-style: normal;

  font-display: swap;

  font-weight: 100 900;

  src: url(./files/inter-cyrillic-ext-wght-normal.woff2) format('woff2-variations');

  unicode-range: U+0460-052F,U+1C80-1C8A,U+20B4,U+2DE0-2DFF,U+A640-A69F,U+FE2E-FE2F;
}

/* inter-cyrillic-wght-normal */

@font-face {
  font-family: 'Inter Variable';

  font-style: normal;

  font-display: swap;

  font-weight: 100 900;

  src: url(./files/inter-cyrillic-wght-normal.woff2) format('woff2-variations');

  unicode-range: U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116;
}

/* inter-greek-ext-wght-normal */

@font-face {
  font-family: 'Inter Variable';

  font-style: normal;

  font-display: swap;

  font-weight: 100 900;

  src: url(./files/inter-greek-ext-wght-normal.woff2) format('woff2-variations');

  unicode-range: U+1F00-1FFF;
}

/* inter-greek-wght-normal */

@font-face {
  font-family: 'Inter Variable';

  font-style: normal;

  font-display: swap;

  font-weight: 100 900;

  src: url(./files/inter-greek-wght-normal.woff2) format('woff2-variations');

  unicode-range: U+0370-0377,U+037A-037F,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03FF;
}

/* inter-vietnamese-wght-normal */

@font-face {
  font-family: 'Inter Variable';

  font-style: normal;

  font-display: swap;

  font-weight: 100 900;

  src: url(./files/inter-vietnamese-wght-normal.woff2) format('woff2-variations');

  unicode-range: U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB;
}

/* inter-latin-ext-wght-normal */

@font-face {
  font-family: 'Inter Variable';

  font-style: normal;

  font-display: swap;

  font-weight: 100 900;

  src: url(./files/inter-latin-ext-wght-normal.woff2) format('woff2-variations');

  unicode-range: U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF;
}

/* inter-latin-wght-normal */

@font-face {
  font-family: 'Inter Variable';

  font-style: normal;

  font-display: swap;

  font-weight: 100 900;

  src: url(./files/inter-latin-wght-normal.woff2) format('woff2-variations');

  unicode-range: U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;
}

/* cardo-latin-400-normal */

@font-face {
  font-family: 'Cardo';

  font-style: normal;

  font-display: swap;

  font-weight: 400;

  src: url(./files/cardo-latin-400-normal.woff2) format('woff2'), url(./files/cardo-latin-400-normal.woff) format('woff');
}

/* cardo-latin-400-italic */

@font-face {
  font-family: 'Cardo';

  font-style: italic;

  font-display: swap;

  font-weight: 400;

  src: url(./files/cardo-latin-400-italic.woff2) format('woff2'), url(./files/cardo-latin-400-italic.woff) format('woff');
}

@property --scroll-position {
  syntax: "<number>";

  inherits: true;

  initial-value: 0;
}

@property --scroll-position-delayed {
  syntax: "<number>";

  inherits: true;

  initial-value: 0;
}</style></head><body>
		<div class="min-h-screen relative flex flex-col overflow-clip" style="timeline-scope: --scroller, --slide-1, --slide-2, --slide-3, --slide-4, --slide-5, --slide-6; --slides: 6; --item-aspect: 335/511;">
			<div class="absolute bg-[#C09E6F] -z-30 inset-0 h-full w-full animate-fade" style="animation-timeline: --slide-2"></div>
			<div class="absolute bg-[#B4806A] -z-30 inset-0 h-full w-full animate-fade" style="animation-timeline: --slide-3"></div>
			<div class="absolute bg-[#68432D] -z-30 inset-0 h-full w-full animate-fade" style="animation-timeline: --slide-4"></div>
			<div class="absolute bg-[#3B626E] -z-30 inset-0 h-full w-full animate-fade" style="animation-timeline: --slide-5"></div>
			<div class="absolute bg-[#2E423D] -z-30 inset-0 h-full w-full animate-fade" style="animation-timeline: --slide-6"></div>
			<header class="frame relative z-50 mx-7 flex max-lg:flex-col justify-between py-6 gap-2">
				<div class="whitespace-nowrap">
					<h1 class="font-bold inline align-middle">CSS-Only Carousels</h1>
					<a title="Read the article" href="https://tympanus.net/codrops/?p=75188">
						<svg class="h-3 ml-0.5 inline-block align-middle" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path fill-rule="evenodd" clip-rule="evenodd" d="M1.00006 0.25H11.7501V11H10.2501V2.81066L1.53039 11.5303L0.469727 10.4697L9.1894 1.75H1.00006V0.25Z" fill="currentColor"/>
						</svg>						
					</a>
				</div>
				<nav class="flex items-center gap-10">
					<a href="index.html">Demo 1</a>
					<a href="index2.html">Demo 2</a>
					<a href="index3.html" aria-current="page">Demo 3</a>
				</nav>
			</header>
			<div class="flex-1 hidden supports-sda:flex min-h-[300px] items-stretch">
				<div class="@container-[size] relative w-full">
					<div class="absolute inset-0 h-full w-full overflow-y-auto snap-mandatory scroll-smooth snap-x scrollbar-hidden" style="scroll-timeline: --scroller x; --item-width: calc(min(100cqh, 1000px) * var(--item-aspect))">
						<div class="grid grid-flow-col px-[--inset-x] auto-cols-[--item-width] h-full w-fit" style="--inset-x: calc(50cqw - var(--item-width)/2)">
							<div role="none" class="snap-center" style="view-timeline: --slide-1 x; view-timeline-inset: var(--inset-x)"></div>
							<div role="none" class="snap-center" style="view-timeline: --slide-2 x; view-timeline-inset: var(--inset-x)"></div>
							<div role="none" class="snap-center" style="view-timeline: --slide-3 x; view-timeline-inset: var(--inset-x)"></div>
							<div role="none" class="snap-center" style="view-timeline: --slide-4 x; view-timeline-inset: var(--inset-x)"></div>
							<div role="none" class="snap-center" style="view-timeline: --slide-5 x; view-timeline-inset: var(--inset-x)"></div>
							<div role="none" class="snap-center" style="view-timeline: --slide-6 x; view-timeline-inset: var(--inset-x)"></div>
						</div>
					</div>
					<!-- Photos -->
					<div class="inset-x-0 inset-y-[7.5cqh] absolute overlap isolate items-center justify-center pointer-events-none">
						<img class="h-full gbgbgb max-h-[1000px]" style="animation: first auto linear both, fade-out auto linear both; animation-timeline: --slide-1; animation-composition: add, replace;" src="/carousel/3/fashion.jpg" alt="fashion" />
						<img class="h-full max-h-[1000px] -z-[1]" style="animation: second auto linear both, first auto linear both, fade-out auto linear both; animation-timeline: --slide-1, --slide-2, --slide-2; animation-composition: add, add, replace;" src="/carousel/3/art.jpg" alt="artwork" />
						<img class="h-full max-h-[1000px] -z-[2]" style="animation: third auto linear both, second auto linear both, first auto linear both, fade-out auto linear both; animation-timeline: --slide-1, --slide-2, --slide-3, --slide-3; animation-composition: add, add, add, replace;" src="/carousel/3/woman.jpg" alt="photography" />
						<img class="h-full max-h-[1000px] -z-[3]" style="animation: fourth auto linear both, third auto linear both, second auto linear both, first auto linear both, fade-out auto linear both; animation-timeline: --slide-1, --slide-2, --slide-3, --slide-4, --slide-4; animation-composition: add, add, add, add, replace;" src="/carousel/3/sunglasses.jpg" alt="photography" />
						<img class="h-full max-h-[1000px] -z-[4]" style="animation: fifth auto linear both, fourth auto linear both, third auto linear both, second auto linear both, first auto linear both, fade-out auto linear both; animation-timeline: --slide-1, --slide-2, --slide-3, --slide-4, --slide-5, --slide-5; animation-composition: add, add, add, add, add, replace;" src="/carousel/3/pockets.jpg" alt="photography" />
						<img class="h-full max-h-[1000px] -z-[5]" style="animation: sixth auto linear both, fifth auto linear both, fourth auto linear both, third auto linear both, second auto linear both, first auto linear both; animation-timeline: --slide-1, --slide-2, --slide-3, --slide-4, --slide-5, --slide-6; animation-composition: add;" src="/carousel/3/lights.jpg" alt="photography" />
					</div>
				</div>
				<!-- Indicator -->
				<div class="[@media(max-aspect-ratio:335/511)]:hidden flex flex-col gap-2 items-center font-medium absolute top-1/2 -translate-y-1/2 left-7">
					<span class="overflow-y-clip">
						<span class="animate-indicator overlap justify-items-center" aria-hidden="true" style="animation-timeline: --scroller">
							<span>01</span>
							<span class="translate-y-[100%]">02</span>
							<span class="translate-y-[200%]">03</span>
							<span class="translate-y-[300%]">04</span>
							<span class="translate-y-[400%]">05</span>
							<span class="translate-y-[500%]">06</span>
						</span>
					</span>
					<div class="bg-white/20">
						<div class="bg-white w-0.5 h-32 animate-progress origin-top" style="animation-timeline: --scroller;"></div>
					</div>
					06
				</div>
				<a href="https://tympanus.net/Tutorials/Velvette/" class="max-lg:hidden [writing-mode:vertical-lr] absolute z-50 top-1/2 -translate-y-1/2 right-7 pointer-events-auto">Previous Demo</a>
			</div>
			<!-- Captions -->
			<div class="h-[0.65em] hidden supports-sda:block animate-scroll-pos [clip-path:inset(0.05em_0_0)] overflow-clip text-[min(15.625rem,20vh)]/[1.2] font-serif select-none" style="animation-timeline: --scroller;">
				<div class="flex flex-col whitespace-nowrap items-center opacity-50 w-fit translate-x-[calc(50vw-50%)] animate-captions *:scale-y-[calc(var(--scroll-velocity-abs)*2+1)] *:translate-y-[calc(var(--scroll-velocity)*-100%)]" style="animation-timeline: --scroller; animation-composition: add; transition: --scroll-position-delayed 0.15s linear; --scroll-velocity: calc(var(--scroll-position) - var(--scroll-position-delayed)); --scroll-velocity-abs: max(var(--scroll-velocity), -1*var(--scroll-velocity))">
					<span>Fashion</span>
					<span>Artworks</span>
					<span>Portraits</span>
					<span>Still Life</span>
					<span>Lifestyle</span>
					<span>Wedding</span>
				</div>
			</div>
			<div class="supports-sda:hidden px-7 pb-7">
				Your browser does not support scroll-driven animations. See <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations">MDN</a> for browser compatibility tables.
			</div>
		</div>
	</body></html>`];
