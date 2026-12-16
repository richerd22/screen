## Flicker, strobes and safety

**The short version:** About 3 in 100 people with epilepsy can have seizures set off by flashing light or high-contrast patterns, most often at flash rates from a few per second into the 20s.[^big-ef][^big-es] Broadcasters and web standards cap flashing at three per second over large parts of the screen, and UK event safety guidance for strobes is four.[^big-itu][^big-wcag][^bigx-hsg195] Invisible LED flicker, blue light and nighttime brightness are separate questions with their own, weaker evidence.

### What is photosensitive epilepsy?

*This chapter is general information drawn from medical and regulatory bodies, not medical advice.*

It is epilepsy in which seizures can be triggered by flashing lights or by contrasting light and dark patterns.[^big-es] The Epilepsy Foundation and the Epilepsy Society both put it at about 3% of people with epilepsy; Epilepsy Action gives 3 to 5 in 100, and about 1 in 4,000 people overall.[^big-ef][^big-es][^big-ea] It is most common in children and teenagers: the Epilepsy Society says most people who develop it are between 7 and 19, and Epilepsy Action reports about twice as many females as males.[^big-es][^big-ea] The Epilepsy Foundation finds relatively few new cases by the mid-20s.[^big-ef]

Doctors look for it with an EEG during photic stimulation, a strobe flashed in front of the eyes.[^big-ef] A wider group shows an abnormal EEG response to light without ever having seizures: the Epilepsy Foundation's 2022 review puts that photoparoxysmal response at 0.3% to 8% of the general population.[^big-fisher] Plenty of people bothered by light get headaches, nausea or dizziness without having epilepsy at all.[^big-ef]

### What flash rates are most likely to trigger a seizure?

Each health body draws the band a little differently.

| Source | Most likely range | Wider range |
|---|---|---|
| Epilepsy Foundation | 5 to 30 flashes per second[^big-ef] | Varies by person |
| Epilepsy Society | 16 to 25 Hz[^big-es] | 3 to 30 Hz common, some up to 60 Hz |
| Epilepsy Action | 10 to 25 Hz[^big-ea] | 3 to 60 Hz |
| Epilepsy Foundation review, 2022 | 15 to 20 Hz[^big-fisher] | 3 to 60 Hz (2005 expert panel) |

Rate is only one dial. Brightness, contrast with the surroundings, viewing distance, the color of the light and whether the eyes are open all matter.[^big-ef] Epilepsy Action adds that risk rises when the light is very bright, fills at least 10% of the visual field or lasts at least half a second, and singles out strong color changes, especially red to blue.[^big-ea] High-contrast stripes, sunlight flickering through trees or off water, and video games can all do it too.[^big-ef]

### What happened with the Pokémon episode in 1997?

On the evening of December 16, 1997, episode 38 of the Pokémon cartoon aired in Japan, and hundreds of viewers, mostly children, were taken to the hospital.[^big-nfk][^big-scmp] About 4.6 million households were watching.[^big-scmp] Neuroscience for Kids, at the University of Washington, counts 685 children carried by ambulance, 310 boys and 375 girls, with more than 150 admitted and two kept over two weeks.[^big-nfk] The South China Morning Post reported more than 520 the next day and a count that later rose to almost 700.[^big-scmp]

Accounts of the trigger differ. The University of Washington summary describes a rocket explosion that flashed red and blue about 12 times a second, followed by about five seconds of flashing from Pikachu's eyes.[^big-nfk] The Epilepsy Foundation's review points to "the red-blue flash sequences of the rocket-launch segment," while the Post's retelling blames Pikachu's "Thunderbolt attack."[^big-fisher][^big-scmp] Most of the children who had seizures had no idea they were sensitive to light.[^big-fisher]

### What are the broadcast rules on flashing images?

In the UK they predate Pokémon. The Independent Television Commission first issued its guidance on flashing images and regular patterns in November 1994 and revised it in 1999 and 2001; Ofcom re-issued it on July 25, 2005.[^big-itc][^big-ofcom-gn] A harmful flash is a pair of opposing brightness changes of 20 candelas per square meter or more where the darker image is below 160; more than three such flashes in any one second over more than a quarter of the screen are not allowed; and any transition to or from saturated red counts regardless of brightness.[^big-itc] Stripes are covered too, once a pattern has more than five light-dark pairs.[^big-itc] Even compliant flashing that runs longer than five seconds may still be a risk.[^big-itc]

Ofcom's guidance opens bluntly: "Flashing images and/or patterns can cause seizures in people with photosensitive epilepsy."[^big-ofcom-gn] A warning before a program is not a substitute for meeting the guidelines unless it is editorially justified.[^big-ofcom-gn] Its reading list starts with Graham Harding and Peter Jeavons' 1994 book Photosensitive Epilepsy, and Harding's name is on the Harding FPA flash and pattern analyzer, which the W3C lists among testing resources.[^big-ofcom-gn][^big-wcag] In 2007 Ofcom found the BBC in breach of its code after three BBC One news bulletins on June 4 and 6 showed an animation of the London 2012 logo; one 45-frame sequence, about two seconds, had "an excessive number of 'flashes'."[^big-outlaw]

The international version is ITU-R BT.1702, "Guidance for the reduction of photosensitive epileptic seizures caused by television," revised in 2018, 2019 and November 2023.[^big-itu] It keeps the same three-flash, 25%, 20-candela and saturated-red rules, adds a contrast limit for HDR above 160 candelas, and notes that a darker room, a bigger or brighter screen or a closer seat can all raise the risk.[^big-itu] It is written for "normal domestic viewing conditions," and suggests watching in a well-lit room from at least two meters away.[^big-itu]

### What is the WCAG three-flashes rule?

The web's version is Success Criterion 2.3.1 of the W3C's Web Content Accessibility Guidelines, at Level A.[^big-wcag] Nothing on a page may flash more than three times in any one second, unless the flashing stays below the general and red flash thresholds.[^big-wcag] The flashing area may total no more than 0.006 steradians within any 10-degree field of view, which the W3C approximates as a 341 by 256 pixel rectangle on a 1024 by 768 screen.[^big-wcag] The 20-candela figure comes straight from ITU-R BT.1702.[^big-wcag]

None of these numbers was written for a 60-foot LED wall. The closest live-event rule is the UK Health and Safety Executive's event safety guide, and it counts strobes, not pixels: four flashes a second or fewer, counting every light in direct view together, with several strobes synchronized and a warning at the entrance or in the program.[^bigx-hsg195] Even at that rate the guide estimates about 5% of flicker-sensitive people are at risk.[^bigx-hsg195]

### Can strobe lights at concerts and festivals cause seizures?

Yes, and both the Epilepsy Foundation and Epilepsy Action list strobes at concerts and clubs among known triggers.[^big-ef][^big-ea] A Dutch study of 28 electronic dance music festivals in 2015, covering 400,343 visitors, recorded 39 seizures: 30 at nighttime events, where strobes are used, and nine by day.[^big-bmj] The authors put the nighttime risk at 3.5 times the daytime risk, while stressing that an observational study cannot prove cause and that the count is probably low.[^big-bmj] Ecstasy use was more common at night, but the researchers concluded the drug alone does not explain the gap.[^big-bmj]

Their advice to organizers was to warn audiences; their advice to people with photosensitive epilepsy was to skip these events or take precautions: get enough sleep, avoid drugs, stay back from the stage and leave quickly at the first sign of an aura.[^big-bmj] Epilepsy Action notes that concerts sometimes warn about strobe lighting but not always, and suggests asking the organizers before the show.[^big-ea]

On rates, the Epilepsy Society cites the Health and Safety Executive's four-per-second ceiling for strobes in clubs and public performances, and Epilepsy Ireland gives the same figure for public events.[^big-es][^big-epie] The Epilepsy Foundation's advisory board recommends fire alarm strobes stay under two flashes per second.[^big-ef] If a strobe starts without warning, the health bodies give the same advice: cover one eye completely with a hand and turn away or leave, and do not just shut the eyes, which can create a flicker effect of its own.[^big-es][^big-ea] For how strobes and lasers sit in a show rig, see https://beam.cold.fyi/.

### Why do some people get headaches from LED flicker?

Because light can flicker faster than anyone can see and still register in the eye and brain. LED fixtures and video tiles are often dimmed with pulse-width modulation, switching the current fully on and off, and the result is temporal light modulation.[^big-ieee][^big-planar][^big-pnnl] A 2023 review from the Pacific Northwest National Laboratory sorts the effects by speed: visible flicker typically from about 3 to 90 Hz, with peak sensitivity near 10 to 15 Hz; the stroboscopic effect, which makes moving things look choppy, from about 80 to 2,000 Hz; and the phantom array, a ghost trail seen when the eyes sweep across a light, from about 80 Hz up to around 11,000 Hz.[^big-pnnl]

The headache evidence goes back to fluorescent tubes. Arnold Wilkins of the University of Essex describes a London office study in which headaches and eye strain halved once the tubes' 100-per-second flicker was removed.[^big-wilkins] In one survey cited by the PNNL review, 45% of people with migraine named flickering light as a trigger, against 6% of controls.[^big-pnnl] France's health agency ANSES said in 2019 that children, teenagers and workers may be more susceptible to the headaches and visual fatigue linked to LED flicker, and recommended keeping modulation to a minimum in all light sources.[^big-anses]

The IEEE published recommended practice 1789 in 2015 on LED current modulation "for mitigating health risks to viewers"; its low-risk rule of thumb allows a maximum percent flicker of 0.08 times the frequency, so 10% at 120 Hz.[^big-ieee][^big-ledsmag] The IEEE moved the standard to inactive status on March 26, 2026.[^big-ieee] The Epilepsy Foundation's review says it is still unknown whether LEDs provoke seizures beyond the effect of any bright flash.[^big-fisher]

### Why do LED walls flicker on camera?

Because the camera's shutter catches the wall's pulses that eyes blend together. LED driver chips run pulse-width modulation for several lines of pixels each, and the number of lines one chip handles is the scan ratio.[^big-planar] On dark content one part of a camera sensor may catch four pulses while another catches three, and the picture shows dark bands.[^big-planar] A lower scan ratio leaves time for a higher refresh rate and more PWM bits; Planar moved its camera-grade CarbonLight CLI VX 1.9 to 1:8 scan and raised it to 1,500 nits.[^big-planar] The tile side lives in [the LED chapter](/led/).

### Do blue light glasses work?

For eye strain at a computer, the best evidence says probably not. A Cochrane review published on August 18, 2023, reviewed 17 randomized trials and found that blue-light filtering lenses "may not attenuate symptoms of eye strain with computer use" over short follow-up.[^big-cochrane] Results for sleep split down the middle, three trials better and three no different, and none of the trials looked at macular health.[^big-cochrane]

ANSES draws a different line. Its 2019 opinion found that acute exposure to blue light has short-term phototoxic effects and chronic exposure raises the risk of age-related macular degeneration, that warm white household LEDs carry low risk, and that even dim blue light in the evening disrupts sleep and body rhythms.[^big-anses] It called for performance standards for protective eyewear, noting that their effectiveness varies and their benefit for sleep is unproven.[^big-anses]

### How bright is too bright for a big screen at night?

Planning rules answer in candelas per square meter, or nits. Victoria, Australia, allows its larger class of illuminated advertising signs up to 6,000 nits by day, 700 at dawn and dusk, and 150 to 350 at night depending on how bright the district is, with light sensors that adjust to ambient light and image changes of a tenth of a second or less.[^big-vic] DarkSky International's guidance is stricter: night maximums from 20 nits in rural zones to 160 in the brightest urban ones, screens off after 11 p.m., or 30 minutes after closing for a business's own sign if that is later, and setbacks of more than a mile from observatories and natural areas where warranted.[^big-darksky] For DarkSky the metric that matters is the light leaving the screen, not the light falling on the ground.[^big-darksky] Daktronics, measuring the other way, puts an example digital billboard at about 0.3 foot-candles from 250 feet, against 0.5 to 3.0 for streetlights.[^big-dak-billboard]

For scale, that camera-grade Planar panel runs at 1,500 nits.[^big-planar] LED light sources are assessed for eye safety under IEC 62471, which sorts lamps from an exempt group up to high-risk Risk Group 3 and pays close attention to the blue peak of white LEDs around 450 to 480 nanometers.[^big-nemko] The International Commission on Non-Ionizing Radiation Protection's 2020 review of LEDs found that blue and white LEDs can potentially damage retinal cells under high irradiance and long exposure, but that acute retinal damage from typical exposure has not been demonstrated; the only clear acute effects it found came from temporal light modulation.[^bigx-icnirp] ANSES has also tied night lighting to higher mortality and lower diversity in animal and plant species and asked for tighter rules on light pollution.[^big-anses]
