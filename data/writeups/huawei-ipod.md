<!-- Migrated from the original project writeup. Raw HTML is intentionally preserved inside Markdown. -->
<p>A friend found this Huawei U2800A in an e-waste recycling spot and gave it to me!</p>
<p>I like the look and the clicky buttons, and it would be nice to have an offline music player for long plane rides but with specific features I find important. But maybe the real goal is to look cool listening to music&hellip;</p>
<img src="assets/projects/mp3/seal.jpeg" alt="Huawei U2800A donor phone">
<h2 class="project-writeup-header project-writeup-header--medium">CONSTRAINTS</h2>
<ul><li>Space is limited by the existing phone's footprint and hardware</li><li>Button placement is predetermined by the keypad</li></ul>
<h2 class="project-writeup-header project-writeup-header--medium">OVERALL DESIGN PLAN</h2>
<ul><li>microSD card storage for offline MP3 playback</li><li>WiFi syncs what's stored on the phone with my Spotify playlists — no need to open the phone and remove the microSD card!</li><li>Probably will eventually make a partner app, as Spotify's API is not very generous&hellip; thinking of scanning the titles in a playlist and downloading those separately, either from YouTube (yt-dlp) or other online sources</li><li>3.5mm headphone jack — I like having the wired earbuds option. I guess I could use USB-C earbuds, but I already have some that are barrel jacks</li><li>Bluetooth support for wireless earbuds</li><li>Small TFT screen for UI</li><li>Reusing the phone's keypad for inputs with a button matrix</li><li>Swapping to USB-C charging + software-controlled powering</li></ul>
<h2 class="project-writeup-header project-writeup-header--medium">MCU</h2>
<p>Originally, this project was planned around the ESP32-S3, mostly for its native USB and smaller SiP packaging options. However, it turns out that the S3 only has BLE &mdash; no Classic Bluetooth &mdash; and Classic BT is what A2DP (actual audio streaming to earbuds) needs.</p>
<p>I switched to an ESP32-WROOM-32E, which has Classic BT, BLE, and WiFi all in one chip. The tradeoff is that this ESP32 doesn't come with native USB. However, I decided to bridge that using a CH340C USB to UART bridge IC, which I believe is a fair tradeoff for built-in BT Classic.</p>
<p>There was also the option of using the ESP32-S3 with an external Bluetooth module that enables Classic BT, but I didn't see enough benefit in doing that and dealing with its complexities over using a USB to UART bridge.</p>
<h2 class="project-writeup-header project-writeup-header--medium">OVERALL PCB ARCHITECTURE</h2>
<ol><li>Power</li><li>MCU</li><li>Storage</li><li>TFT Screen</li><li>Audio Out</li><li>Keypad</li></ol>
<h1 class="project-writeup-header project-writeup-header--large">1. POWER</h1>
<img src="assets/projects/mp3/power.png" alt="Power management schematic">
<h3 class="project-writeup-header project-writeup-header--small">GETTING POWER IN</h3>
<ul><li>USB-C input, with 5.1k pull-downs on CC1/CC2 &mdash; needed or most chargers won't supply current at all</li></ul>
<h3 class="project-writeup-header project-writeup-header--small">CHARGING</h3>
<ul><li>MCP73831-2-OT, regulating to 4.2V</li><li>Went with the SOT-23-5 package (not the DFN version) so I can actually hand-solder it</li><li>Fast-charge current set via a single PROG resistor, sized around 0.5C</li></ul>
<img src="assets/projects/mp3/charging.png" alt="Charging circuit">
<h3 class="project-writeup-header project-writeup-header--small">3.3V RAIL</h3>
<ul><li>AP2112K-3.3 LDO, chosen over the AMS1117 for its lower dropout &mdash; keeps the board running further into a discharged battery instead of browning out early</li></ul>
<img src="assets/projects/mp3/rail.png" alt="3.3V rail">
<h3 class="project-writeup-header project-writeup-header--small">SOFTWARE POWER SWITCH</h3>
<ul><li>P-MOSFET between battery and everything downstream, held on by either a physical button or an ESP32 GPIO (through a diode so they don't fight each other)</li><li>Lets firmware hold the board on after boot and cut power cleanly on shutdown</li></ul>
<img src="assets/projects/mp3/reset.png" alt="Software power switch">
<h3 class="project-writeup-header project-writeup-header--small">EXTRAS</h3>
<ul><li>Charge-status LED also feeds a firmware-readable GPIO off the same node</li><li>Test points on the regulator's in/out for easier debugging later</li></ul>
<br><p><em>Thoughts:</em> I considered reusing the original Huawei battery, but its unknown health and odd connector pushed me toward a fresh JST-PH LiPo instead.</p>
<h1 class="project-writeup-header project-writeup-header--large">2. MCU</h1>
<h3 class="project-writeup-header project-writeup-header--small">CHIP</h3>
<ul><li>Started with the ESP32-S3, but it's BLE-only &mdash; no Classic Bluetooth, which A2DP audio streaming actually needs</li><li>Switched to a plain ESP32-WROOM-32E for native Classic BT + BLE + WiFi</li><li>Trade-off: no native USB anymore, so a CH340C handles flashing/serial</li></ul>
<img src="assets/projects/mp3/uart.png" alt="USB to UART circuit">
<h3 class="project-writeup-header project-writeup-header--small">FLASHING</h3>
<ul><li>Auto-program circuit (two BC817s off the CH340's DTR/RTS) so no manual boot-button dance</li></ul>
<h3 class="project-writeup-header project-writeup-header--small">PIN BUDGET</h3>
<ul><li>Mapped every peripheral against usable GPIOs before wiring anything</li><li>Avoided the strapping pins (0/2/4/5/12/15)</li><li>Moved all 23 buttons onto I2C expanders, which freed up enough room for everything else to get its own dedicated pin, with one spare left</li></ul>
<br><p><em>Thoughts:</em> the S3-era plan included a separate Bluetooth audio module, since the S3 couldn't do A2DP alone. Not needed anymore now that the MCU handles Classic BT natively &mdash; planning to just use the ESP32's own radio.</p>
<img src="assets/projects/mp3/esp32.png" alt="ESP32 circuit">
<h1 class="project-writeup-header project-writeup-header--large">3. STORAGE</h1>
<ul><li>Running the SD card in SPI mode, not native 4-bit mode &mdash; less speed, but reuses hardware the chip already has</li><li>10k pull-ups on CMD and all four DAT lines per the SD Association spec, CLK excluded since it's always actively driven</li><li>The unused DAT1/DAT2 lines get a pull-up each and nothing else</li></ul>
<img src="assets/projects/mp3/sd.png" alt="microSD storage circuit">
<h1 class="project-writeup-header project-writeup-header--large">4. TFT SCREEN &mdash; IN PROGRESS</h1>
<ul><li>Shares the SPI bus with the SD card, separate chip-select</li><li>Backlight on a PWM pin for dimming</li><li>Reset line moved to an I2C expander pin &mdash; barely toggled, didn't need a dedicated GPIO</li><li>TBD: haven't picked the exact driver IC yet</li></ul>
<h1 class="project-writeup-header project-writeup-header--large">5. AUDIO OUT &mdash; NOT STARTED</h1>
<ul><li>Plan: PCM5102A I2S DAC &rarr; headphone amp &rarr; 3.5mm jack, with a parallel tap for Bluetooth audio</li></ul>
<h1 class="project-writeup-header project-writeup-header--large">6. KEYPAD &mdash; NOT STARTED</h1>
<ul><li>Plan: two MCP23017 I2C expanders, all 23 buttons wired directly with internal pull-ups &mdash; no matrix scanning needed once the expanders solved the pin budget</li></ul>
<img src="assets/projects/mp3/wocover.png" alt="Huawei U2800A donor phone">
