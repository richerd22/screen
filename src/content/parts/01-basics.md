## How a screen makes light

**The short version:** Every screen in a venue, from a phone to a stadium wall, builds its picture from red, green and blue light, mixed in tiny points called pixels. What separates them is how that light is made (a tube, a lamp through a chip, a laser on a phosphor, a diode), how bright it gets in nits or lumens, how fine the grid is, and how fast it switches. Those numbers decide where a screen works, how close you can stand, and whether a camera will see it the way your eye does.

### How does a screen make color?

A screen makes color by adding light, not by mixing pigment. Equal parts green and red read as yellow, green and blue as cyan, red and blue as magenta, and equal red, green and blue together stimulate all three kinds of cone cell in the eye and register as white.[^pix-fsu] Epson's first LCD projector, the VPJ-700 from January 1989, built its picture by "combining red, green, and blue beams of light" from three separate liquid crystal panels.[^pix-epson] Diamond Vision's 1980 stadium board put red, green, blue and a second green inside each pixel.[^pix-ethw] An LED wall does the same thing with tiny diodes, which is why full-color LED video had to wait until blue and green LEDs became widely available in the 1990s.[^pix-barco-led] The three researchers who got bright blue light out of a semiconductor in the early 1990s, after three decades of trying, shared the 2014 Nobel Prize in Physics for it.[^pix-nobel]

### What is pixel pitch, and how is it different from resolution?

Pixel pitch is the distance in millimeters from the center of one pixel to the center of the next.[^pix-planar-pitch] Resolution is how many pixels there are in total. On a TV the two are welded together by the size of the glass, but on an LED wall they come apart: you choose a pitch, then build the wall as wide as the budget allows, and the resolution falls out of the math. Barco's example is a 4K picture, 3,840 by 2,160 pixels, which needs fewer modules at 1.5 mm than at 2.5 mm because each module packs in more pixels.[^pix-barco-pitch] A smaller pitch means more pixels per square meter and a sharper picture up close; a bigger pitch costs less and holds up fine from the back of an arena.[^pix-planar-pitch] Outdoor signage can sit at 8.33 mm,[^pixx-lg] while indoor MicroLED walls such as Planar's DirectLight Ultra go down to 0.7 mm.[^pixx-planar-ultra]

### How far away should you stand from an LED wall?

Makers publish rules of thumb, and they do not agree. Daktronics says the optimal viewing distance in feet is about three times the pitch in millimeters, so a 10 mm screen looks best from about 30 feet.[^pix-dak-distance] Barco works in meters and doubles the pitch, which puts the same 10 mm screen at 20 meters, roughly 66 feet.[^pix-barco-pitch] Planar offers a quick "10x rule" (pitch times 10 gives feet) and a stricter "visual acuity distance" of pitch times 3,438, in millimeters, the point at which a viewer with 20/20 vision stops seeing individual pixels.[^pix-planar-pitch]

| Pitch | Daktronics (3x, feet) | Barco (2x, meters) | Planar 10x rule (feet) | Planar visual acuity distance |
|---|---|---|---|---|
| 1 mm | about 3 ft | 2 m | 10 ft | 11 ft 3 in (3.44 m) |
| 3 mm | about 9 ft | 6 m | 30 ft | 33 ft 10 in (10.31 m) |
| 10 mm | about 30 ft | 20 m | 100 ft | 112 ft 10 in (34.38 m) |

Barco and Planar describe their figures the same way, as the point where individual pixels disappear into a smooth picture, and still land far apart.[^pix-barco-pitch][^pix-planar-pitch] Barco adds that control rooms reading small text may need even more distance than its formula gives.[^pix-barco-pitch]

### What is the difference between nits and lumens?

Nits measure how bright a surface looks; lumens measure how much light a source throws. A nit is one candela per square meter, a lumen is the total visible light a source produces, and lux is lumens landing on a square meter.[^pix-benq] That is why LED walls and TVs, which emit their own light, are rated in nits, and projectors, whose light depends on how big a screen it is spread across, are rated in lumens. ANSI lumens, defined by the American National Standards Institute, measure what the projector itself puts out, and BenQ notes they usually come in around 30 percent of the lumens of the light source inside.[^pix-benq] Cinema specs still quote the foot-lambert, one candela per square foot.[^pix-benq][^pix-smpte431]

The SMPTE digital cinema standard, approved April 18, 2006, sets a theater's white at 48 nits (14 foot-lamberts).[^pix-smpte431] The ITU's high dynamic range standard asks for a reference monitor that peaks at 1,000 nits or more.[^pix-itu2100] A virtual production tile like ROE's Black Pearl BP2V2 is calibrated to 1,500 nits,[^pix-roe-bp2] a touring outdoor tile like ROE's CB5 MKII to 6,000,[^pix-4wall-cb5] and LG's GSEG083 outdoor signage to 7,000.[^pixx-lg] On the projector side, Epson's 1989 VPJ-700 managed about 100 lumens,[^pix-epson] and Panasonic's large-venue PT-RQ50K is rated at 50,000.[^pix-panasonic]

### What do refresh rate and scan rate mean on an LED screen?

Refresh rate is how many times per second the diodes are redrawn, and scan rate (or scan ratio) is how many rows of pixels share one driver chip. A 1:16 panel lights one row in every 16 at any instant, and the eye stitches the passes together into a whole picture.[^pix-planar-scan] A lower ratio gives each driver fewer rows and leaves time for a higher refresh rate or more brightness steps.[^pix-planar-scan] The BP2V2, built for film sets, is a 1:8 scan panel with a 7,680 Hz refresh rate and 16-bit grayscale.[^pix-roe-bp2]

LEDs also dim by switching, not by turning down. Changing the current shifts an LED's color, so displays dim with pulse-width modulation: the diodes flick on and off, and the eye averages the pulses into a steady, dimmer glow.[^pix-dxomark] DXOMARK puts OLED phone dimming at about 50 to 500 Hz, and measured a Galaxy Note20 Ultra with a 120 Hz screen refresh whose dimming pulsed at 240 Hz.[^pix-dxomark] Refresh rate on a spec sheet and the rate at which the light actually blinks are two different numbers, which matters the moment a camera points at the screen (more on that in [the LED chapter](/led/)).

### What is color gamut, and what do Rec. 709, DCI-P3 and Rec. 2020 mean?

Color gamut is the range of colors a screen can show, usually drawn as a triangle on the CIE chart of everything the eye can see. Christie puts the three common standards side by side: Rec. 709, built for HDTV, covers 35.9 percent of visible colors; DCI-P3, the cinema standard, covers 53.6 percent; and Rec. 2020, published by the ITU in 2012 for ultra-high-definition TV, covers 75.8 percent.[^pix-christie-2020] The ITU's HDR standard, BT.2100 from July 2016, specifies single-wavelength primaries: red at 630 nm, green at 532 nm, blue at 467 nm.[^pix-itu2100] Christie says pure red, green and blue laser projection reaches about 98 percent of Rec. 2020,[^pix-christie-2020] and Barco says RGB laser can reach it where laser phosphor cannot.[^pix-barco-laser]

HDR is the brightness half of the same story. BT.2100 defines two ways to encode it, PQ and HLG, at 10 or 12 bits per color, with frame sizes up to 7,680 by 4,320 and frame rates up to 120 Hz; the PQ curve runs all the way to 10,000 nits.[^pix-itu2100]

### What does contrast ratio mean, and why do the numbers lie?

Contrast ratio is the brightest white a screen can show divided by its darkest black. Epson's first LCD projector promised 100:1 or better in 1989.[^pix-epson] Outdoors, the real enemy is the sun: ambient light washes out the black, which is why LED makers add louvers and matte black coatings, and Daktronics shows two displays with the same listed contrast ratio performing very differently.[^pix-dak-contrast] Indoors, the room takes its cut. RealD measured a sample cinema's system contrast at 600:1 with a projector rated 1,100:1, and Barco put a projector rated 1,000,000:1 at about 714:1 in the auditorium, once light scattering and reflecting around the room is counted.[^pixx-dd-contrast]

### How did projectors get from candles to lasers?

Projection started with a flame behind painted glass. The Magic Lantern Society traces a drawing of a projected devil to about 1420 and a working lantern in Christiaan Huygens's hands by November 1659, lit by candles and later by limelight, arc lamps and mineral oil lamps.[^pix-lantern] Television went big almost at once: RCA's Harold Law showed a 10-foot CRT-projected image in 1937, and by 1951 about 100 theaters had television projection, roughly three quarters of it from RCA.[^pix-id-proj] For bigger rooms, the Swiss Eidophor shone a xenon lamp through a thin film of oil that an electron beam rippled into an image; later models filled screens of about 40 by 50 feet with more than 10,000 lumens and threw the picture more than 650 feet.[^pix-eidophor] Three-tube CRT projectors such as the 1972 Advent VideoBeam and Sony's VPH series carried video projection for decades; by the 1998 InfoComm show only six were left in the computer-resolution categories.[^pix-id-proj]

Projectors fall into a few families:

| Type | How it makes the picture | Dated milestone |
|---|---|---|
| CRT (three-tube) | Red, green and blue picture tubes, each with its own lens | Advent VideoBeam, 1972[^pix-id-proj] |
| Oil-film light valve (Eidophor) | Electron beam ripples an oil film; schlieren optics turn ripples into light | Gretag production from 1958[^pix-id-proj] |
| 3LCD | Light split into red, green, blue, each through its own transmissive LCD panel | Epson VPJ-700, January 1989[^pix-epson] |
| DLP | Up to two million micromirrors per chip tilt thousands of times a second[^pix-lemelson] | Larry Hornbeck's DMD, 1987[^pix-spectrum-dmd] |
| LCoS (JVC D-ILA) | Liquid crystal over mirror-like pixel electrodes on a silicon chip | D-ILA production began 1997[^pix-jvc] |
| Laser phosphor | Blue lasers hit a yellow phosphor wheel to make white | Barco large-venue laser phosphor range, March 2017[^pix-barco-timeline] |
| RGB laser | Separate red, green and blue lasers | Barco began laser development in 2010, RGB first[^pix-barco-laser] |

The DLP chip is the one Hornbeck invented at Texas Instruments, and on June 18, 1999, he sat in a Burbank theater for *Star Wars: Episode I - The Phantom Menace* projected through it, which he called "the first digital exhibition of a major motion picture."[^pix-spectrum-dmd] That June, two 12,000-lumen ILA light-valve projectors from Hughes-JVC showed the film to paying audiences in Los Angeles and New York.[^pix-id-proj] Single-chip DLP can show nearly 17 million colors and three-chip DLP about 35 trillion.[^pix-lemelson] Casio introduced its first laser and LED hybrid projector in 2010,[^pix-casio] and Barco lays out the tradeoff plainly: laser phosphor typically lands around 15,000 to 25,000 lumens and fades to half brightness after about 30,000 hours, while RGB laser reaches up to about 60,000 lumens and holds 80 percent over a similar life.[^pix-barco-laser]

[[MODULE:tech]]

### How do plasma, OLED, MicroLED and e-paper make light?

Each one lights or shapes the pixel itself instead of shining a lamp through it. Plasma came first, invented at the University of Illinois in 1964 by Donald Bitzer, H. Gene Slottow and student Robert Willson for the PLATO teaching network; each pixel "glowed like a little neon sign" and stayed lit until it was told to change.[^pix-illinois] OLED, which needs none of the backlight an LCD depends on, traces to Ching Tang's 1987 paper at Eastman Kodak, with Steven Van Slyke as co-inventor.[^pix-rochester] Samsung's "The Wall," shown January 7, 2018, builds the picture from micrometer-scale LEDs that serve as their own light, with no color filter and no backlight, in bezel-less modules that join into larger shapes.[^pix-samsung-wall] E-paper goes the other way and emits nothing: E Ink's microcapsules, first made to move on January 23, 1997, hold charged white and black particles in oil that an electric field pulls to the surface.[^pix-scifri] And one trick uses no screen at all: Pepper's ghost, introduced at London's Royal Polytechnic Institution on Christmas Eve 1862 in a staging of Dickens's *The Haunted Man*, reflects a brightly lit figure hidden below the stage in a sheet of plate glass the audience cannot see.[^pixx-rpi]
