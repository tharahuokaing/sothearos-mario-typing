# sothearos-mario-typing
🏫 សាលាបឋមសិក្សាសុធារស — Mario Typing Test (Khmer Unicode NiDA)

A modern, joyful, Mario-inspired browser typing game designed specifically for first-time learners and primary school students at សាលាបឋមសិក្សាសុធារស (Sothearos Primary School) to master Khmer Unicode (NiDA) touch typing.

✨ Key Features

4-Stage Progressive Khmer Unicode (NiDA) Curriculum:

Stage 1 (វគ្គ ១): Core Consonants (ក, ខ, ង, ច, ដ, ត, ន, ប, ម, យ, រ, ល, វ, ស, ហ)

Stage 2 (វគ្គ ២): Dependent Vowels (ា, ិ, ី, ុ, ូ, េ, ោ)

Stage 3 (វគ្គ ៣): Subscript Coeng (្) combinations using the J key (ក្ដ, ខ្ម, ស្វ, ក្រ, ប្រ, ត្រ...)

Stage 4 (វគ្គ ៤): Everyday Primary School Khmer Words (កុក, ចាប, សាលា, សៀវភៅ, ខ្មែរ, គ្រូ, សិស្ស, សុធារស)

Visual NiDA Keyboard & Finger-Color Guide:

Live pulsing key highlights and color-coded finger placement guides (Left/Right Pinky, Ring, Middle, Index, and Thumb).

Classroom & Beginner Controls:

🐢 Gentle / Slow Pace: Automatically prevents stuck inputs on typos so young beginners build confidence without frustration.

👨‍🏫 Teacher Mode: Unlocks a quick Skip (រំលងពាក្យនេះ) button for live classroom demonstrations.

⌨️ Keyboard Guide Toggle: Hide the on-screen keyboard once students memorize key positions.

Built-in Retro Arcade Sound Effects:

Pure Web Audio API synthesized sound effects for button clicks, keystrokes, Mario jumps, coin collection, gentle bumps, and stage-clear fanfare—zero external .mp3 assets required.

📁 Project Structure

sothearos-mario-typing/
├── index.html      # Semantic layout, HUD, Mario stage, and classroom controls
├── style.css       # Arcade styling, animations, and finger-coded keyboard layout
├── app.js          # Khmer NiDA mapping, curriculum stages, and Web Audio sound engine
└── README.md       # Project documentation


🚀 Getting Started

Run Locally

Clone or download this repository:

git clone https://github.com/your-username/sothearos-mario-typing.git
cd sothearos-mario-typing


Open index.html directly in any modern browser (Google Chrome, Microsoft Edge, or Firefox). No build tools or servers are needed.

Deploy on GitHub Pages

Push index.html, style.css, app.js, and README.md to your GitHub repository.

Go to Settings → Pages.

Under Build and deployment, select Deploy from a branch, choose main (and /root), and click Save.

Your classroom typing game will be live at https://your-username.github.io/sothearos-mario-typing/.

⌨️ How to Prepare Student Computers

Before starting a typing session:

Switch the operating system keyboard layout to Khmer Unicode (NiDA) (Windows + Space on Windows or Control + Space on macOS).

Click inside the typing box on screen and press the highlighted key on the NiDA keyboard.

For subscript consonants (ជើងអក្សរ), remind students to press J between the base consonant and subscript consonant (e.g., K + J + R = ក្រ).

🛠️ Built With

HTML5 & CSS3 (Custom animations, responsive grid/flex layout, Kantumruy Pro & Press Start 2P fonts)

Vanilla JavaScript (ES6+)

Web Audio API (Real-time synthesized sound effects)

📜 License

Created for educational and classroom use at សាលាបឋមសិក្សាសុធារស (Sothearos Primary School). Free to use and adapt for teaching Khmer digital literacy.
