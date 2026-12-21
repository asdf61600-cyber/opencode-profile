# Reactverse 组件索引

> 官方站点：https://reactverse.dev/ · 抓取日期：2026-12-08 · 共 140 个组件
> 本地源码：`components/<slug>/`（React 源码 + CSS Module + README 用法文档）
> 机器可读元数据：`catalog.json` · 来源与许可：`SOURCE.md`

**图例**：`WebGL` = three.js / R3F · `Canvas` = Canvas 2D · `rAF` = requestAnimationFrame · `CSS动画` = @keyframes · `过渡` = CSS transition · `循环` = infinite 循环动画

## 分类总览

| 分类 | 数量 | 代表组件 |
| --- | --- | --- |
| Backgrounds | 32 | `chroma-mesh` |
| Buttons | 9 | `magnetic-button` |
| Cards | 16 | `tilt-card` |
| Feedback | 7 | `spectrum-loader` |
| Images | 20 | `image-cube` |
| Inputs | 16 | `range-window` |
| Navigation | 13 | `expanding-panels` |
| Overlays | 4 | `slide-drawer` |
| Text Effects | 23 | `gradient-text` |
| **合计** | **140** | |

## 代表组件（15 个，建议从这里读起）

### Gradient Text（`gradient-text`）

- 一句话：A flowing colour gradient inside your type.
- 技术：CSS动画 · 循环
- 为什么选它：最小改造样板：一个 span + CSS 渐变位移动画，进 Remotion 最容易逐帧化。
- 源码与用法：`components/gradient-text/`

### Chroma Mesh（`chroma-mesh`）

- 一句话：Slow-moving colour clouds with a fine grain texture.
- 技术：CSS动画 · 循环
- 为什么选它：纯 CSS 多层模糊色块 + 颗粒噪声，循环动画，做背景视频的性价比最高。
- 源码与用法：`components/chroma-mesh/`

### Lava Lamp（`lava-lamp`）

- 一句话：Warm liquid forms merge and drift inside a softly lit glass lamp.
- 技术：CSS动画 · 循环
- 为什么选它：SVG 液体 blob + CSS 关键帧，慢速循环，适合长时间背景。
- 源码与用法：`components/lava-lamp/`

### Particle Vortex（`particle-vortex`）

- 一句话：Fine particles trace a slowly turning spiral around your content.
- 技术：CSS动画 · 循环
- 为什么选它：SVG 粒子螺旋 + CSS 旋转，无 JS 动画循环，视频化只需替换时间轴。
- 源码与用法：`components/particle-vortex/`

### Dot Field（`dot-field`）

- 一句话：A field of dots that parts and brightens around your pointer.
- 技术：Canvas · rAF
- 为什么选它：Canvas 2D + rAF + 指针交互，是 7 个 Canvas 2D 背景的代表。
- 源码与用法：`components/dot-field/`

### Spectral Drift Background（`spectral-drift-background`）

- 一句话：Fluid ribbons of light with interactive distortion.
- 技术：WebGL
- 为什么选它：three.js + R3F 的 WebGL 流体背景，代表 8 个 WebGL 组件。
- 源码与用法：`components/spectral-drift-background/`

### Tilt Card（`tilt-card`）

- 一句话：A card with pointer-driven perspective and a moving reflection.
- 技术：过渡
- 为什么选它：指针驱动的 3D 倾斜 + 反光，CSS transition 交互型卡片的代表。
- 源码与用法：`components/tilt-card/`

### Flip Card（`flip-card`）

- 一句话：Two faces, one card. Flip it with a keyboard-accessible control.
- 技术：过渡
- 为什么选它：CSS 3D 翻转 + 键盘可访问控制，纯过渡、无 rAF。
- 源码与用法：`components/flip-card/`

### Magnetic Button（`magnetic-button`）

- 一句话：A tactile button that follows the pointer with a soft pull.
- 技术：过渡
- 为什么选它：磁吸指针 + 弹簧感，交互型按钮的代表。
- 源码与用法：`components/magnetic-button/`

### Expanding Panels（`expanding-panels`）

- 一句话：A row of panels that opens around the selected item.
- 技术：过渡
- 为什么选它：一排面板围绕选中项展开，导航类交互的代表。
- 源码与用法：`components/expanding-panels/`

### Slide Drawer（`slide-drawer`）

- 一句话：A full-height side panel slides over a softened backdrop with native modal focus.
- 技术：CSS动画
- 为什么选它：带 focus trap 的全高抽屉，Overlay 类里最完整的可访问性实现。
- 源码与用法：`components/slide-drawer/`

### Spectrum Loader（`spectrum-loader`）

- 一句话：A quiet spectrum of rounded bars rises and falls in a travelling rhythm.
- 技术：CSS动画 · 循环
- 为什么选它：纯 CSS 频谱条循环，天然的 loading 视频素材。
- 源码与用法：`components/spectrum-loader/`

### Text Curtain（`text-curtain`）

- 一句话：Lines rise through invisible masks with a measured editorial reveal.
- 技术：过渡
- 为什么选它：遮罩行升起式文字揭示，过渡驱动、适合片头字效。
- 源码与用法：`components/text-curtain/`

### Image Cube（`image-cube`）

- 一句话：A four-sided image cube turns with a weighted 3D transition.
- 技术：过渡
- 为什么选它：四面图片立方体 3D 翻转，图片类里最适合视频展示的结构。
- 源码与用法：`components/image-cube/`

### Holo Code Card（`holo-code-card`）

- 一句话：A code block with an interactive holographic surface.
- 技术：WebGL · 过渡
- 为什么选它：唯一带 4 个三方依赖（three/R3F/lucide/prism）的全息代码卡，复杂度上限样本。
- 源码与用法：`components/holo-code-card/`

## 全部组件（按分类）

### Backgrounds（32）

| 组件 | 一句话 | 技术标记 |
| --- | --- | --- |
| [Aurora Flares](components/aurora-flares/README.md) | Flowing bands of colour that follow the pointer. | WebGL |
| [Caustic Surface](components/caustic-surface/README.md) | Distorted pools of light drift across a deep water surface. | CSS动画 · 循环 |
| ★ [Chroma Mesh](components/chroma-mesh/README.md) | Slow-moving colour clouds with a fine grain texture. | CSS动画 · 循环 |
| [Constellation Field](components/constellation-field/README.md) | Fine star maps drift and twinkle behind your content. | CSS动画 · 循环 |
| [Contour Field](components/contour-field/README.md) | Slowly turning contour lines respond to the pointer. | CSS动画 · 过渡 · 循环 |
| ★ [Dot Field](components/dot-field/README.md) | A field of dots that parts and brightens around your pointer. | Canvas · rAF |
| [Dune Field](components/dune-field/README.md) | Layered dunes drift beneath fine ridges of warm light. | CSS动画 · 循环 |
| [Eclipse Orbit](components/eclipse-orbit/README.md) | A shadowed sphere wrapped in fine orbital rings and warm rim light. | CSS动画 · 循环 |
| [Event Horizon](components/event-horizon/README.md) | A dark celestial silhouette bends warm orbital threads into a glowing disc. | Canvas · rAF |
| [Glacial Rift](components/glacial-rift/README.md) | Sculpted ice walls frame a luminous, slowly shifting blue crevasse. | Canvas · rAF |
| [Guilloche Field](components/guilloche-field/README.md) | Fine engraved loops turn through an intricate geometric rosette. | CSS动画 · 循环 |
| [Halftone Wave](components/halftone-wave/README.md) | Waves of growing dots roll through a soft halftone field. | CSS动画 · 循环 |
| [Helix Field](components/helix-field/README.md) | Two strands of shaded particles rotate around fine connecting rungs. | Canvas · rAF |
| [Image Trail](components/image-trail/README.md) | Images follow the pointer, then drift and fade away. | CSS动画 |
| [Isometric Prisms](components/isometric-prisms/README.md) | A staggered field of solid prisms floats above an isometric plane. | CSS动画 · 循环 |
| [Kinetic Mobile](components/kinetic-mobile/README.md) | Suspended discs, rings and counterweights sway on fine connecting rods. | CSS动画 · 循环 |
| ★ [Lava Lamp](components/lava-lamp/README.md) | Warm liquid forms merge and drift inside a softly lit glass lamp. | CSS动画 · 循环 |
| [Light Beams](components/light-beams/README.md) | Soft shafts of light drift across a dark, atmospheric field. | CSS动画 · 循环 |
| [Liquify Lens](components/liquify-lens/README.md) | A movable glass lens that refracts your image. | WebGL |
| [Luminous Ridges](components/luminous-ridges/README.md) | Glowing landscape ridges beneath drifting digital mist. | Canvas · rAF |
| [Magnetic Grid](components/magnetic-grid/README.md) | A grid that bends and lights up around the pointer. | WebGL |
| [Moire Field](components/moire-field/README.md) | Interference patterns drift as two fine-line fields cross. | CSS动画 · 过渡 · 循环 |
| [Opal Current](components/opal-current/README.md) | Pearlescent liquid folds shift between jade, rose and soft silver. | Canvas · rAF |
| ★ [Particle Vortex](components/particle-vortex/README.md) | Fine particles trace a slowly turning spiral around your content. | CSS动画 · 循环 |
| [Photon Grid](components/photon-grid/README.md) | A perspective grid with an animated horizon. | WebGL · CSS动画 · 过渡 · 循环 |
| [Ribbon Tunnel](components/ribbon-tunnel/README.md) | Nested ribbons twist into a softly lit geometric tunnel. | CSS动画 · 循环 |
| [Ripple Field](components/ripple-field/README.md) | Concentric rings bloom from each pointer movement. | CSS动画 |
| [Silk Waves](components/silk-waves/README.md) | Soft ribbons of light drift like folds in silk. | CSS动画 · 循环 |
| [Solar Veil](components/solar-veil/README.md) | Copper light curtains hang in fine, flowing folds above a dark horizon. | Canvas · rAF |
| ★ [Spectral Drift Background](components/spectral-drift-background/README.md) | Fluid ribbons of light with interactive distortion. | WebGL |
| [Wave Lattice](components/wave-lattice/README.md) | A fine perspective mesh drifts over a sculpted wave surface. | CSS动画 · 循环 |
| [Woven Field](components/woven-field/README.md) | Interlaced metallic ribbons drift across a softly shaded weave. | CSS动画 · 循环 |

### Buttons（9）

| 组件 | 一句话 | 技术标记 |
| --- | --- | --- |
| [Aurora Pill Button](components/aurora-pill-button/README.md) | A pill button with a cursor-following highlight. | 过渡 |
| [Aurora Shimmer](components/aurora-shimmer/README.md) | A coloured button with a light sweep on hover. | CSS动画 · 过渡 |
| [Corner Button](components/corner-button/README.md) | A clipped corner floods the button with colour as its arrow turns. | 过渡 |
| [Hold Button](components/hold-button/README.md) | Press and hold as a progress fill builds toward confirmation. | rAF · 过渡 |
| [Keycap Button](components/keycap-button/README.md) | A sculpted keycap compresses into its base with a satisfying press. | 过渡 |
| ★ [Magnetic Button](components/magnetic-button/README.md) | A tactile button that follows the pointer with a soft pull. | 过渡 |
| [Morph Button](components/morph-button/README.md) | An action label contracts into a circular loader and resolves to a checkmark. | CSS动画 · 过渡 · 循环 |
| [Shutter Button](components/shutter-button/README.md) | Alternating shutters close into a solid button face on hover or focus. | 过渡 |
| [Stamp Button](components/stamp-button/README.md) | A raised rubber-stamp button leaves a fading outline when pressed. | CSS动画 · 过渡 |

### Cards（16）

| 组件 | 一句话 | 技术标记 |
| --- | --- | --- |
| [Book Card](components/book-card/README.md) | A dimensional cover swings open to reveal the page inside. | 过渡 |
| [Border Beam](components/border-beam/README.md) | A moving gradient border around your content. | CSS动画 · 循环 |
| [Draggable Card Stack](components/draggable-card-stack/README.md) | Swipe through a stack of cards with a spring-like return. | 过渡 |
| [Envelope Card](components/envelope-card/README.md) | A paper flap lifts in 3D as a message slides out of its envelope. | 过渡 |
| ★ [Flip Card](components/flip-card/README.md) | Two faces, one card. Flip it with a keyboard-accessible control. | 过渡 |
| [Foil Card](components/foil-card/README.md) | Fine metallic grooves catch a shifting iridescent pointer highlight. | 过渡 |
| [Folder Preview](components/folder-preview/README.md) | A dimensional folder opens to fan out its contents. | 过渡 |
| [Hanging Card](components/hanging-card/README.md) | A suspended badge swings naturally after you drag and release its handle. | rAF |
| ★ [Holo Code Card](components/holo-code-card/README.md) | A code block with an interactive holographic surface. | WebGL · 过渡 |
| [Notched Card](components/notched-card/README.md) | A precision-cut card with chamfered corners and a folded accent. | 静态 |
| [Paper Peel](components/paper-peel/README.md) | A paper corner curls upward and rolls back to reveal the face beneath. | rAF · 过渡 |
| [Receipt Card](components/receipt-card/README.md) | A lightly textured receipt pairs precise item rows with a torn paper edge. | 静态 |
| [Scroll Stack](components/scroll-stack/README.md) | Cards collect into a layered stack as you scroll. | 静态 |
| [Spotlight Card](components/spotlight-card/README.md) | A soft highlight that follows the pointer across your card. | 过渡 |
| [Ticket Card](components/ticket-card/README.md) | Textured paper, die-cut notches, and a perforated stub with a subtle pointer tilt. | 过渡 |
| ★ [Tilt Card](components/tilt-card/README.md) | A card with pointer-driven perspective and a moving reflection. | 过渡 |

### Feedback（7）

| 组件 | 一句话 | 技术标记 |
| --- | --- | --- |
| [Fluid Meter](components/fluid-meter/README.md) | A circular gauge fills with two gently moving layers of liquid. | CSS动画 · 过渡 · 循环 |
| [Flux Toast Stack](components/flux-toast-stack/README.md) | Notifications that expand on hover and dismiss individually. | rAF · CSS动画 · 过渡 |
| [Orbit Loader](components/orbit-loader/README.md) | Three tilted rings turn around a pin of light while content loads. | CSS动画 · 循环 |
| [Segment Gauge](components/segment-gauge/README.md) | Fine radial segments illuminate around a precise numeric readout. | 过渡 |
| [Signal Bars](components/signal-bars/README.md) | Sculpted signal bars rise and fall in a staggered rhythmic wave. | CSS动画 · 循环 |
| ★ [Spectrum Loader](components/spectrum-loader/README.md) | A quiet spectrum of rounded bars rises and falls in a travelling rhythm. | CSS动画 · 循环 |
| [Stacked Progress](components/stacked-progress/README.md) | Coloured segments show a composition with a fine texture and a compact legend. | 过渡 |

### Images（20）

| 组件 | 一句话 | 技术标记 |
| --- | --- | --- |
| [Before / After Reveal](components/before-after-reveal/README.md) | Slide between two images with a precise, accessible divider. | 静态 |
| [Contact Sheet](components/contact-sheet/README.md) | A framed image gallery with numbered photographic thumbnails. | 过渡 |
| [Filmstrip Gallery](components/filmstrip-gallery/README.md) | An editorial image strip with snap scrolling and quiet captions. | rAF · 过渡 |
| [Fluted Glass](components/fluted-glass/README.md) | Vertical glass ridges refract an image and clear on hover or focus. | 过渡 |
| ★ [Image Cube](components/image-cube/README.md) | A four-sided image cube turns with a weighted 3D transition. | 过渡 |
| [Image Hover Reveal](components/image-hover-reveal/README.md) | A list that reveals a floating image on hover or keyboard focus. | CSS动画 · 过渡 |
| [Image Loupe](components/image-loupe/README.md) | A glass-rimmed loupe follows the pointer to reveal the finer details. | 过渡 |
| [Iris Reveal](components/iris-reveal/README.md) | A circular aperture opens through a quiet cover to reveal your image. | 过渡 |
| [Kaleidoscope Image](components/kaleidoscope-image/README.md) | Mirrored image wedges turn into a slowly rotating radial pattern. | CSS动画 · 循环 |
| [Lenticular Image](components/lenticular-image/README.md) | Two images shift through fine optical ridges as the angle changes. | 过渡 |
| [Lightbox Gallery](components/lightbox-gallery/README.md) | An editorial image grid opens into a focused, keyboard-accessible viewing room. | CSS动画 · 过渡 |
| [Mosaic Image](components/mosaic-image/README.md) | An image separates into floating ceramic-like tiles on interaction. | 过渡 |
| [Origami Reveal](components/origami-reveal/README.md) | Four triangular paper folds lift in 3D to uncover an image. | 过渡 |
| [Parallax Scene](components/parallax-scene/README.md) | Transparent image layers separate in depth as the pointer crosses the scene. | 过渡 |
| [Perspective Gallery](components/perspective-gallery/README.md) | Angled image panels turn toward you as a selected photograph opens. | 过渡 |
| [Pixel Reveal](components/pixel-reveal/README.md) | An image emerges through a cascading grid of tiles. | 过渡 |
| [Polaroid Fan](components/polaroid-fan/README.md) | A fan of paper photographs lifts into focus. | 过渡 |
| [Rolodex Gallery](components/rolodex-gallery/README.md) | A tactile card file cycles through your images in a layered 3D stack. | 过渡 |
| [Shutter Gallery](components/shutter-gallery/README.md) | Images reveal in staggered vertical strips. | CSS动画 |
| [Slice Parallax](components/slice-parallax/README.md) | An image separates into polished vertical slivers that shift with the pointer. | 过渡 |

### Inputs（16）

| 组件 | 一句话 | 技术标记 |
| --- | --- | --- |
| [Balance Slider](components/balance-slider/README.md) | A brass beam tilts as a weighted slider moves across its scale. | 过渡 |
| [Constellation Rating](components/constellation-rating/README.md) | Faceted stars lift into selection with a small marker beneath the chosen rating. | 过渡 |
| [Elastic Slider](components/elastic-slider/README.md) | A range slider with a flexible track and a soft spring return. | 过渡 |
| [Liquid Toggle](components/liquid-toggle/README.md) | A soft switch with a liquid trail behind its moving thumb. | 过渡 |
| [Number Stepper](components/number-stepper/README.md) | Recessed numbers and tactile keys make a small control feel substantial. | CSS动画 · 过渡 |
| [Password Input](components/password-input/README.md) | A recessed password field pairs a reveal control with an optional strength indicator. | 过渡 |
| [Petal Toggle](components/petal-toggle/README.md) | A sculptural flower unfurls its petals as the switch turns on. | 过渡 |
| [Range Dial](components/range-dial/README.md) | A precision rotary control with an illuminated arc and fine ticks. | 静态 |
| [Range Window](components/range-window/README.md) | Two machined handles define a highlighted interval on a recessed track. | 静态 |
| [Search Capsule](components/search-capsule/README.md) | A recessed search field expands into a polished capsule as you type. | 过渡 |
| [Segmented Control](components/segmented-control/README.md) | A softly raised selection glides between compact, tactile options. | 过渡 |
| [Slide to Confirm](components/slide-to-confirm/README.md) | Drag a tactile handle across its track to confirm an action. | rAF · 过渡 |
| [Swatch Picker](components/swatch-picker/README.md) | Tactile colour tiles lift into selection with a small checkmark. | 过渡 |
| [Tag Composer](components/tag-composer/README.md) | Editable tags collect inside a softly framed input with individual remove controls. | 静态 |
| [Toggle Board](components/toggle-board/README.md) | A bank of tactile keys holds independent selections with illuminated indicators. | 过渡 |
| [Wheel Picker](components/wheel-picker/README.md) | A cylindrical list settles into a softly framed selection. | 过渡 |

### Navigation（13）

| 组件 | 一句话 | 技术标记 |
| --- | --- | --- |
| [Aurora Tabs](components/aurora-tabs/README.md) | A tab strip with a sliding active indicator. | 过渡 |
| [Avatar Cluster](components/avatar-cluster/README.md) | An overlapping group of avatars expands with floating name cards. | 过渡 |
| [Bookmark Tabs](components/bookmark-tabs/README.md) | Numbered paper tabs with a bookmark ribbon and an inset content panel. | 过渡 |
| ★ [Expanding Panels](components/expanding-panels/README.md) | A row of panels that opens around the selected item. | 过渡 |
| [Folding Menu](components/folding-menu/README.md) | Numbered navigation panels unfold beneath a compact, tactile trigger. | 过渡 |
| [Glass Dock Nav](components/glass-dock-nav/README.md) | A translucent navigation dock with a sliding highlight. | CSS动画 · 过渡 · 循环 |
| [Infinite Marquee](components/infinite-marquee/README.md) | A continuous, reversible loop of your content. | CSS动画 · 循环 |
| [Magnifying Dock](components/magnifying-dock/README.md) | Dock icons grow around the pointer with lifted labels and a soft glass base. | 过渡 |
| [Pagination Rail](components/pagination-rail/README.md) | A raised selection moves through a compact row of numbered page controls. | 过渡 |
| [Path Stepper](components/path-stepper/README.md) | Numbered stops connect into a clean vertical route with completed and current states. | 过渡 |
| [Radial Menu](components/radial-menu/README.md) | Actions fan out around a central trigger. | rAF · 过渡 |
| [Spring Accordion](components/spring-accordion/README.md) | Numbered panels open with a soft expansion and a rotating circular control. | 过渡 |
| [Stacked Breadcrumbs](components/stacked-breadcrumbs/README.md) | Layered chevron tabs create a compact trail with a distinct current page. | 过渡 |

### Overlays（4）

| 组件 | 一句话 | 技术标记 |
| --- | --- | --- |
| [Command Palette](components/command-palette/README.md) | A searchable command menu with grouped actions and keyboard navigation. | rAF |
| [Nebula Modal](components/nebula-modal/README.md) | A controlled dialog with a soft coloured backdrop. | CSS动画 |
| [Peek Popover](components/peek-popover/README.md) | A compact disclosure opens into a softly hinged floating surface. | CSS动画 · 过渡 |
| ★ [Slide Drawer](components/slide-drawer/README.md) | A full-height side panel slides over a softened backdrop with native modal focus. | CSS动画 |

### Text Effects（23）

| 组件 | 一句话 | 技术标记 |
| --- | --- | --- |
| [Arc Text](components/arc-text/README.md) | Circular typography slowly revolves around your content. | CSS动画 · 循环 |
| [Cosmic Heading](components/cosmic-heading/README.md) | Text that changes weight near the pointer. | rAF · CSS动画 · 循环 |
| [Disperse Text](components/disperse-text/README.md) | Letters break formation on hover, then settle back into line. | 过渡 |
| [Dot Matrix Text](components/dot-matrix-text/README.md) | Amber pinpoints form a crisp matrix display with a soft travelling pulse. | CSS动画 · 循环 |
| [Embossed Text](components/embossed-text/README.md) | Sculpted metallic lettering catches the light as your pointer moves. | 静态 |
| [Extruded Text](components/extruded-text/README.md) | Solid dimensional type that tilts toward the pointer. | 过渡 |
| [Focus Text](components/focus-text/README.md) | Shift focus between words with a moving frame and soft blur. | 过渡 |
| ★ [Gradient Text](components/gradient-text/README.md) | A flowing colour gradient inside your type. | CSS动画 · 循环 |
| [Kinetic Type Field](components/kinetic-type-field/README.md) | Letters that repel the pointer and drift back into place. | WebGL |
| [Marker Text](components/marker-text/README.md) | A loose hand-drawn mark circles or underlines your words. | 过渡 |
| [Morphing Words](components/morphing-words/README.md) | Words dissolve through a soft blur while the headline keeps its width. | CSS动画 |
| [Nebula Text Halo](components/nebula-text-halo/README.md) | Crisp text over a drifting, reactive colour field. | WebGL · 过渡 |
| [Outline Echo](components/outline-echo/README.md) | Outlined copies of your type fan into a shifting dimensional echo. | 过渡 |
| [Reflection Text](components/reflection-text/README.md) | Crisp typography meets a soft, fading reflection beneath the baseline. | 静态 |
| [Ribbon Text](components/ribbon-text/README.md) | A travelling wave bends letters through light and shade. | CSS动画 · 循环 |
| [Rolling Counter](components/rolling-counter/README.md) | Numbers roll into place on individual digit reels. | rAF · 过渡 |
| [Scan Text](components/scan-text/README.md) | A warm scanning light brings a dim headline into focus. | CSS动画 · 循环 |
| [Scramble Text](components/scramble-text/README.md) | Characters shuffle into place on hover, focus, or scroll. | rAF |
| [Split Flap Text](components/split-flap-text/README.md) | Mechanical letter tiles flip in sequence as the message changes. | CSS动画 |
| [Split Text](components/split-text/README.md) | A staggered character reveal as text enters the viewport. | 过渡 |
| ★ [Text Curtain](components/text-curtain/README.md) | Lines rise through invisible masks with a measured editorial reveal. | 过渡 |
| [Text Roll](components/text-roll/README.md) | Letters roll into a second colour on hover or focus. | 过渡 |
| [Typewriter Text](components/typewriter-text/README.md) | A crisp typing loop with a steady, blinking cursor. | CSS动画 · 循环 |

## 视频适用性与 Remotion 改造

### 最适合直接做视频素材（循环动画、无指针依赖、非 WebGL）

共 30 个：`caustic-surface`、`chroma-mesh`、`constellation-field`、`dune-field`、`eclipse-orbit`、`guilloche-field`、`halftone-wave`、`isometric-prisms`、`kinetic-mobile`、`lava-lamp`、`light-beams`、`particle-vortex`、`ribbon-tunnel`、`silk-waves`、`wave-lattice`、`woven-field`、`morph-button`、`border-beam`、`fluid-meter`、`orbit-loader`、`signal-bars`、`spectrum-loader`、`kaleidoscope-image`、`infinite-marquee`、`arc-text`、`dot-matrix-text`、`gradient-text`、`ribbon-text`、`scan-text`、`typewriter-text`

这些是纯 CSS/SVG 循环动画，视觉上天然可循环；进 Remotion 只需把 CSS 时间轴换成 frame 驱动（见下）。

### WebGL / three.js（视觉强但渲染重）

共 8 个：`aurora-flares`、`liquify-lens`、`magnetic-grid`、`photon-grid`、`spectral-drift-background`、`holo-code-card`、`kinetic-type-field`、`nebula-text-halo`

在 Remotion 里需要 WebGL 上下文 + `delayRender`/`continueRender` 等首帧，渲染成本和不确定性最高。

### 需要逐帧改造的类型

- **CSS @keyframes 动画（49 个）**：Remotion 按帧截图时 CSS animation 走的是真实时间，不会跟 frame。改法：给元素加 `animation-play-state: paused`，用负 `animation-delay`（或 Web Animations API 的 `currentTime`）绑定 `useCurrentFrame()`。
- **CSS transition（80 个）**：多为 hover / 指针 / 选中状态驱动。视频里要么把状态固定成 props，要么用 frame 计算插值重写。
- **requestAnimationFrame（18 个）**：`dot-field`、`event-horizon`、`glacial-rift`、`helix-field`、`luminous-ridges`、`opal-current`、`solar-veil`、`hold-button`、`hanging-card`、`paper-peel`、`flux-toast-stack`、`filmstrip-gallery`、`slide-to-confirm`、`radial-menu`、`command-palette`、`cosmic-heading`、`rolling-counter`、`scramble-text`。rAF 循环需改为 `useCurrentFrame()` 里每帧计算并重绘。
- **Canvas 2D（7 个）**：`dot-field`、`event-horizon`、`glacial-rift`、`helix-field`、`luminous-ridges`、`opal-current`、`solar-veil`。每帧重绘，配 `delayRender`；若内部有 rAF 循环要去掉。
- **WebGL / three.js（8 个）**：除上面的 canvas 问题外，还要处理纹理加载、pixelRatio 与 GPU 上下文。

### 纯静态（无动画，可直接复用）

`notched-card`、`receipt-card`、`scroll-stack`、`before-after-reveal`、`range-dial`、`range-window`、`tag-composer`、`embossed-text`、`reflection-text`

### 主要风险

1. **许可不是 SPDX 标准许可证**：Reactverse Terms of Use 允许个人/商业使用、复制、修改、分发（署名非必需），但不得把原 demo 声称为自己独家作品。分发源码归档时保留来源说明。
2. **无官方公开仓库**：源码只能从站点抓取；站点改版后 slug 或源码结构可能变化（本次抓取日期 2026-12-08）。
3. **WebGL 组件依赖链重**：three + R3F + drei 共 8 个组件，在无 GPU 的 CI/渲染环境下可能失败。
4. **交互组件不是现成视频**：指针、拖拽、键盘状态需要自己模拟，否则只是一张静止画面。
5. **CSS 动画不可直接逐帧**：不做上面的改造，Remotion 输出会出现动画不同步或闪烁。
