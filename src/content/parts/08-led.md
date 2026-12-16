## LED walls

**The short version:** An LED wall is a grid of small, self-lit tiles, each carrying red, green and blue diodes, fed by a processor that slices the video and sends each tile its share over network cable to a receiver card inside it. LED video left the scoreboard for the road in the 1990s, once blue LEDs made full color possible, and pixel pitch has since shrunk from tens of millimeters to under one. Today's spec sheets talk as much about cameras, weight and power as about brightness.

### When did LED video go from scoreboards to touring?

LED video went on tour in the late 1990s. Blue and green LEDs only became widely available that decade, which is what made full-color LED displays possible,[^pix-barco-led] and LED screens first turned up in rock shows on U2's PopMart tour in 1997.[^pix-spectrum-nin] Before that, stadium screens such as Mitsubishi's Diamond Vision built their pixels from small cathode ray tubes,[^pix-ethw] a story told in [the Jumbotron chapter](/jumbotron/). Robert Simpson, founder director of Electrosonic, notes that late-1980s AlInGaP chips gave efficient red and amber but no full color, which arrived with Nichia's blue and then green InGaN LEDs; he places LED pixel-cluster screens at pitches like 40 mm in the mid-to-late 1990s.[^pix-blooloop]

U2's PopMart tour of 1997 carried one of the first LED walls built for the road. SACO Technologies, a Montreal company that normally made control panels and road signs, supplied the LED modules plus 2,000 spares, and the wall measured 50 by 150 feet with LEDs spaced about 95 mm apart, eight to a pixel.[^pix-ld-popmart] It was built from 4,500 aluminum tubes in 22 columns that folded onto each other, went up in about three hours, traveled in two trucks, and cost the band about $6 million.[^pix-ld-popmart] Live Design credits architect Mark Fisher, working with Frederic Opsomer and Richard Hartman, with the first videowall designed and built by touring personnel; the tour opened on April 25.[^pix-ld-popmart] SACO dates it to 1997, says it set a Guinness World Record for size, and says U2 were the first to carry a SACO LED screen.[^pix-saco] Simpson's account gives it as 52 by 17 meters with 150,000 pixels.[^pix-blooloop]

Rental-grade product followed. Barco's first LED product, Dlite, was a robust tile for fixed outdoor installs that also worked in rental; Barco itself dates it to 1998 in one place and 1999 in another.[^pix-barco-led][^pix-barco-timeline] Dlite was heavy for touring, so Barco followed it in 2001 with Ilite, at 6, 8, 10 and 12 mm, which was a big success in rental.[^pix-barco-led]

### How small has pixel pitch gotten?

LED pitch has gone from about 95 mm on PopMart to under 1 mm on indoor walls, though coarse pitches never went away.

| Year | Screen | Pitch |
|---|---|---|
| 1997 | U2 PopMart | about 95 mm between LEDs[^pix-ld-popmart] |
| mid-to-late 1990s | LED pixel-cluster displays | 40 mm[^pix-blooloop] |
| 2001 | Barco Ilite rental tiles | 6, 8, 10, 12 mm[^pix-barco-led] |
| 2002 | Paul McCartney tour screen | 9 mm[^pix-spectrum-nin] |
| 2008 | Comcast lobby display, Philadelphia (Barco NX-4) | 4 mm[^pix-blooloop] |
| 2008 | Nine Inch Nails tour front screen | 25 mm[^pix-spectrum-nin] |
| 2013 | 4K LED shown at ISE (Silicon Core modules) | 1.9 mm, 1.5 mm in prototype[^pix-blooloop] |
| current | Planar DirectLight Ultra 0.7 (indoor MicroLED) | 0.7 mm[^pixx-planar-ultra] |

The Nine Inch Nails row is no typo. The band played behind a near-transparent front screen, 4 by 15 meters of 60 cm panels with pixels 25 mm apart, nearly 90,000 in all; two of these thin, low-resolution "stealth" screens hung in front of a high-resolution wall built to the McCartney show's spec.[^pix-spectrum-nin] Barco dates the start of the narrow pixel pitch era to 2017.[^pix-barco-led]

### What is the difference between SMD, COB and MicroLED?

The three are ways of packaging the same red, green and blue chips. In SMD (surface-mounted device), the individual LED chips are soldered onto the circuit board one by one. In COB (chip on board), many tiny chips are mounted straight onto a single board and sealed under a resin or silicone layer, so the module gives off light from one continuous surface.[^pixx-avixa] MicroLED shrinks the emitters to the micrometer scale: Samsung's "The Wall," unveiled at its CES First Look event on January 7, 2018, was a 146-inch modular screen whose micrometer-scale LEDs served as their own light with no color filter or backlight.[^pix-samsung-wall] ROE's Black Pearl BP2V2, which ROE says is used in virtual production studios around the world, is built on black SMD 1515 packages.[^pix-roe-bp2]

### What are LED tiles, panels and cabinets, and how much do they weigh?

A tile (also called a panel or cabinet) is the framed unit a wall is built from, and each one carries its own receiver card.[^pix-dak-nova] Spec sheets give weight and power per panel.

| Panel | Pitch | Size | Weight | Max / typical power | Brightness |
|---|---|---|---|---|---|
| ROE Black Pearl BP2V2 (indoor)[^pix-roe-bp2] | 2.84 mm | 500 x 500 mm | 9.35 kg | 190 W / 95 W | 1,500 nits |
| ROE CB5 MKII (outdoor)[^pix-4wall-cb5] | 5.77 mm | 600 x 1,200 mm | 12.2 kg | 480 W / 240 W | 6,000 nits |
| ROE Vanish V8T (outdoor, 50% transparent)[^pix-roe-v8t] | 8.9 mm | 1,000 x 1,000 mm | 18.2 kg | 480 W / 240 W | 4,000 nits |

A square meter of BP2V2, four panels, comes to about 37 kg and up to about 760 W.[^pix-roe-bp2] On all three sheets the average power is half the maximum. Mechanical limits are published too: ROE rates the BP2V2 for a maximum of 20 panels hung and 12 stacked.[^pix-roe-bp2]

### What does an LED processor do, and what is a receiver card?

The processor takes a normal video signal and turns it into data each tile can use; the receiver card in each tile takes its slice and drives the diodes. Daktronics' guide to a NovaStar system shows the chain: a computer feeds a sending box, a Cat6 cable runs to Port A of the receiver card in the first cabinet, and each cabinet's Port B daisy-chains to the next.[^pix-dak-nova] A cable from the last cabinet back to the sender gives a redundant path. The same guide puts the copper limit at 100 meters in one place and 150 in another; beyond it, fiber converters add up to 850 meters.[^pix-dak-nova]

NovaStar, Colorlight and Brompton all make this kind of system. NovaStar's MX6000 Pro 8K controller takes up to 16 4K inputs and drives up to 141 million pixels, and the company lists the Beijing 2008 Olympic opening ceremony among its jobs.[^pix-novastar] Colorlight makes control systems, video processors and calibration systems and reports more than 1,200 employees, over 600 of them R&D engineers.[^pix-colorlight] Brompton Technology, established in West London in 2011, built its processing to drive rental panels from any maker, and one of its first jobs was the 2013 Academy Awards broadcast.[^pix-bw-brompton][^pix-post-brompton] Its Tessera SX40, which debuted in 2018 and was used on *The Mandalorian* and *House of the Dragon*, won an Engineering Emmy in 2023.[^pix-bw-brompton] Brompton says its Tessera G1 receiver card, from early 2023, supports up to one million pixels per panel.[^pix-asc-vp]

### What do genlock and HDR do on an LED wall?

Genlock (generator lock) makes a device's internal clock run in step with a reference signal. It matters wherever sources have to line up for clean cuts on a switcher, and direct-view LED has brought it back onto film sets.[^pix-svc-genlock] Brompton pushed the idea further with ShutterSync in Tessera v3.2, announced April 27, 2021, which automatically adjusts the timing of the wall's refresh to suit the camera.[^pix-lsi-shuttersync] Frame Remapping, used alongside it, interleaves different images in the output so that more than one camera can work in the same LED volume.[^pix-lsi-shuttersync]

HDR on an LED wall means the content can specify an exact, absolute brightness and color for every pixel.[^pix-asc-hdr] Brompton CTO Chris Deighton says HDR brings "much larger contrast ratios and color gamuts," and the company requires its Dynamic Calibration on any panel meant to show true HDR, which keeps color accurate and lets a wall switch quickly between brightness and color targets.[^pix-asc-hdr] Dynamic Calibration launched in 2019, built on Brompton's in-house Hydra measuring system.[^pix-post-brompton]

### Why do LED walls flicker or show moiré on phone and camera video?

The flicker is timing; the moiré is geometry. LED walls build each frame by lighting rows in turn,[^pix-planar-scan] and LEDs dim by pulsing on and off rather than by turning down,[^pix-dxomark] so a camera's shutter can catch four pulses in one part of its sensor and three in another, which shows up as dark bands, worst on dark content.[^pix-planar-scan] Panels with a lower scan ratio have time for a higher refresh rate, which leaves less room for the mismatch.[^pix-planar-scan] Slow-motion footage of dimmed phone screens shows the same thing as black lines across the picture.[^pix-dxomark]

Moiré is aliasing. The wall's pixel grid has one spacing and the camera sensor's photosite grid has another, and when the wall's pattern is finer than the sensor can resolve, the two interfere into rippling lines.[^pix-asc-moire] Jay Holben, technical editor of *American Cinematographer*, lists the cures: finer pitch, a higher-resolution sensor, or more distance and softer focus on the wall.[^pix-asc-moire] He also warns that a downscaling monitor can show moiré that is not actually in the recording.[^pix-asc-moire]

### How bright does an outdoor LED screen need to be, and what is transparent LED?

Outdoor LED is rated far brighter than indoor because it competes with the sun. LG's GSEG083 outdoor signage cabinet is calibrated to 7,000 nits and rated IP66 front and rear.[^pixx-lg] Touring tiles sit a little lower; ROE's CB5 MKII is listed at 6,000 nits and IP65,[^pix-4wall-cb5] against 1,500 nits for the indoor BP2V2.[^pix-roe-bp2] Brightness alone does not win in daylight, because sunlight lifts the blacks, which is what louvers and matte black faces on outdoor modules are for.[^pix-dak-contrast]

Transparent LED leaves open space between the rows of pixels, so whatever stands behind the screen still shows through.[^pix-saco] ROE's Vanish V8S MKII is 62 percent transparent at 8.9 mm, the V5S MKII 35 percent at 5.6 mm,[^pix-roe-vanish] and the outdoor V8T 50 percent at 8.9 mm.[^pix-roe-v8t] SACO's V-Thru panels let Bono perform inside the video on U2's 2015 tour, two screens each 96 feet wide and 22.5 feet tall built from 240 panels apiece.[^pix-saco] LED in and behind the DJ booth gets its own treatment at [Showfile](https://showfile.cold.fyi/).

### How does an LED wall tour?

Big tours rent their walls, along with the crew who build and run them, from rental and integration companies. For Adele's 10-night Munich residency in August 2024, Solotech supplied a 4,159.7 square meter outdoor wall from 6,200 ROE CB5 MKII tiles, run by 26 Brompton Tessera SX40 processors and more than 100 Tessera XD data distribution units, and Guinness listed it as the largest continuous outdoor LED screen (temporary).[^pix-adele] When Ed Sheeran's Mathematics Tour opened in Dublin in 2022, Colonel Tom Touring supplied more than 1,100 square meters of ROE panels, including a 462 square meter circular halo of Vanish V8T and double-sided IMAG screens hung from six 30-meter masts, run by five active SX40 processors and one backup.[^pix-sheeran]

The crew list shows the job. PRG's July 2026 write-up of the video system for Rush's Fifty Something tour, which opened at the Kia Forum, credits a lead LED technician, camera operators who double as LED technicians, a video crew chief, a media server programmer, a video engineer and a video director, with Vanish 8 panels in a custom 90-degree corner and touring headers that cut the number of automated hoists by half.[^pix-prg-rush] Freight is the other measure. PopMart's 1997 wall fit in two trucks.[^pix-ld-popmart] On Morgan Wallen's I'm the Problem stadium tour, TAIT's staging and automation, including an LED media deck of 7-inch MD6 tiles on the runway and thrust, filled seven trucks and averaged eight and a half hours to load in and three hours 45 minutes to load out.[^pixx-ld-wallen]
