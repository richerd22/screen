## Who makes the visuals

**The short version:** Behind every tour screen is a small credit list: a creative or show director, a video designer, a content studio of animators and 3D artists, and media server programmers who turn the files into a show that can be cued. Studios such as United Visual Artists and 59 Productions in London and Moment Factory and Silent Partners Studio in Montreal do much of that work, and some of them started with VJs. Some of it now renders live in engines like Notch, TouchDesigner and Unreal instead of being baked into video files.

### Who actually makes the visuals for a concert?

A team does, and the credits on a big tour read like a film's. For Hans Zimmer Live, video designer Peter Nigrini worked with scenic designer Derek McLane and lighting designer John Featherstone, and his credit list ran to a lead animator, three more animators, an illustrator, an assistant video designer, a Notch programmer, a disguise lead programmer, a second programmer who also operated the tour, and another tour operator.[^vj-zimmer] On Ed Sheeran's Mathematics tour, creative director Mark Cunniffe of TwoTrucks Productions commissioned the video looks, and Evoke Studios created content for 10 songs and handled "Disguise media server programming and workflow."[^vj-sheeran]

The jobs split roughly like this:

| Role | What the job covers | Example from the credits |
|---|---|---|
| Creative or show director | the overall look and story of the show | Mark Cunniffe on Ed Sheeran's Mathematics tour[^vj-sheeran] |
| Video designer | the content plan and its look across every screen | Peter Nigrini on Hans Zimmer Live[^vj-zimmer] |
| Animators and illustrators | building the clips and real-time scenes | Robert Figueira, lead animator, Hans Zimmer Live[^vj-zimmer] |
| Media server programmer | loading, mapping and cueing content on the servers | Evoke Studios on the Sheeran tour[^vj-sheeran] |
| Tour operator | running the servers show to show | disguise tour operators on Hans Zimmer Live[^vj-zimmer] |
| Video director | live cameras and IMAG | Dirk Sanders, concert video director[^vj-imag] |

### Which studios make show visuals?

A short list of studios carries a lot of the big-ticket work, and many of them grew out of club or art practice. Moment Factory was founded in Montreal in 2001 by Dominic Audet and Sakchin Bessette, who met in the city's rave scene over a shared passion for VJing; it now has outposts in Tokyo, Paris, New York, Singapore, Abu Dhabi and Riyadh, and its clients include Madonna and Billie Eilish.[^vj-moment] 59 Productions, with Leo Warner as founding director, was "in its infancy in 2001" and supplied the audiovisual and light elements for the opening of the London 2012 Olympics with Danny Boyle.[^vj-59]

Silent Partners Studio was cofounded in 2014 and lists Taylor Swift's reputation Stadium Tour, the Harry Styles stadium tour, Muse's Simulation Theory tour and Celine Dion's Courage World Tour among its work.[^vj-silent] It is based in Montreal and opened a Los Angeles office in 2020.[^vj-x-canada] London's NorthHouse, founded by Tom Bairstow in 2012, counts Coldplay's world tours, the Super Bowl Halftime Show and the King's Coronation Concert in its credits, and had 14 full-time staff in June 2023.[^vj-northhouse][^vj-x-ceotoday] Treatment Studio in London was founded by Willie Williams and Sam Pattinson; Rolling Stone UK, writing in October 2023 during U2's Sphere residency, described Williams as U2's longtime creative director and set designer and "a part of Treatment Studio."[^vj-treatment][^vj-rsuk] Those Sphere shows are covered in [the stage chapter](/stage/).

dandelion+burdock started in 2005 "as a small studio exploring how moving image could live in real spaces," now has offices in London and Los Angeles, and made New Year's light shows on the Burj Khalifa in 2018 and 2019 that took three Guinness World Records.[^vj-dandb] London's Light Surgeons still make live cinema alongside museum commissions such as generative visuals for the Voyager installation at the National Maritime Museum.[^vj-lightsurg]

### How did a Massive Attack tour lead to disguise?

It started with one band's backdrop. In late 2002 Chris Bird and Matt Clark, commissioned to light an upcoming Massive Attack tour, called in Ash Nehru, and the stage backdrop became a computer terminal streaming live data such as soccer scores, local weather and messages from the audience.[^vj-ieee] In IEEE Spectrum's 2008 account, the three formed United Visual Artists shortly after the tour ended; by then UVA had a full-time staff of 13 and had just licensed Nehru's D3 software to an LED rental company.[^vj-ieee] UVA tells it differently, as a studio "founded and led by British artist Matt Clark since 2003."[^vj-uva]

The software became its own business. d3 Technologies renamed itself disguise at LDI in November 2017.[^vj-svc] dandelion+burdock's Nils Porrmann, already VJing for UVA, was shown "the very early versions of Disguise's d3 software" by Nehru, and over two decades the studio's feedback helped turn d3 into the Designer software.[^vj-dandb] UVA, meanwhile, marked its 20th year with the survey show UVA: Synchronicity at 180 Studios in 2023, and lists Massive Attack, Battles, James Blake and Ben Frost among the musicians it has worked with.[^vj-uva]

### How is concert content made?

Most content is built in 3D and either rendered ahead of time as video files or generated live by a real-time engine on the server. Pre-rendering gets slow at large sizes: for Phish's four-night run at Sphere, Moment Factory's team found "Pre-rendering everything for a 16K screen was out of the question," and built real-time generative visuals in Unreal Engine instead, checking scale and animation timing in a digital double of the venue before arriving on site.[^vj-unreal] The band improvises, so the team needed pieces that could run anywhere from five minutes to almost 18, and Myreze built a 10-parameter toolkit that an operator played from a lighting board through Unreal's DMX plugin.[^vj-unreal]

Notch was "Originally designed for live visuals for events," and its Playback product runs inside media servers.[^vj-cgch] disguise's gx servers launched in 2017 with Notch support built in.[^vj-svc] The company's RenderStream protocol lets engines such as Unreal, Unity, TouchDesigner and Notch run under the control of a disguise server.[^vj-x-dgglossary] On Hans Zimmer Live, disguise RX render nodes generated content in real time.[^vj-zimmer] Derivative's TouchDesigner has driven installations such as AI·magination at ARTECHOUSE in New York and Volvox Labs' robotic piece The Beach.[^vj-deriv]

Nigrini skipped the source films for the Zimmer tour: "We did not use original film footage, primarily because we wanted the music to stand on its own."[^vj-zimmer] Instead he built his palette from color charts of each film's original grading, had a commissioned illustrator's artwork animated for The Lion King, and color-processed the live camera feeds to match.[^vj-zimmer]

### How does a studio deliver content to a tour?

As files, cut to fit a map of the screens. disguise's Designer plays QuickTime movies up to 16,384 by 16,384 pixels in a short list of codecs: DXV, HAP, ProRes, QuickTime Animation and NotchLC, which sits between HAP and lossless image sequences for quality and performance.[^vj-x-dgformats]

The map comes first. Each surface is unwrapped into a UV map, which is rendered out as a flat content template that animators drop into Photoshop or After Effects as a background. The template's aspect ratio has to match the UV map's so pixels stay square, and its pixel density should match or beat what the projectors actually land on the surface; get either wrong and the content stretches or turns blocky. In disguise's worked example, three HD projectors covering one long screen call for a template 3,698 by 1,080 pixels.[^vj-x-dgtemplate] LED is stricter. Processors only capture strict rectangular outputs, pixel for pixel, so an LED screen needs a precise grid-like UV map, and the server can chop, mirror and rotate its output to match the processor.[^vj-x-dguvout] That way the content team works from templates while technicians handle outputs, and neither redoes the other's work.[^vj-x-dguvout]

Evoke's Chema Menendez said a tour that size needs "an intuitive folder structure with clear, consistent naming conventions," so nobody is hunting for a file or a new version of a graphic on site.[^vj-sheeran] Some calls can't be made in a studio. No rehearsal room could hold the full Mathematics stage, so frame rates and text sizes were fine-tuned on the road, with video meant to read for fans 10 meters away or 100.[^vj-sheeran] Moment Factory had three months to prepare Phish at Sphere, against a usual six months to a year, and 400 TB of content to move.[^vj-unreal]

### What does a media server programmer do?

The programmer turns finished content into a show the crew can run and the artist can change. On the Sheeran tour, which played 74 stadium dates from March 2022 in London to September 2023 in North America, Evoke pre-programmed before reaching site, built in room to adjust content at each venue, and set up show control so the performance could vary night to night.[^vj-sheeran] Tours usually run on linear timecode or cue triggers; here disguise's Sockpuppet feature treated every layer as a lighting fixture personality, so the operator could run some layers from the lighting desk's cue stack and others from the timeline.[^vj-sheeran] Credits often split the job between a lead programmer and a second programmer who stays on as the touring operator, as on Hans Zimmer Live.[^vj-zimmer]

### What is IMAG and who directs it?

IMAG is the live camera picture of the performers on the screens, and a video director cuts it. Live Design, talking to concert video director Dirk Sanders in 2014, described its basic job as connecting "the fan to the artist they came to see."[^vj-imag] On a Kanye West tour, IMAG went unseen for large parts of the show, and Sanders said that "had a profound effect on the feedback we got from the fans far from the stage."[^vj-imag] The history and hardware of IMAG are in [the stage chapter](/stage/).

### Can VJs use free loops and Creative Commons visuals?

Some loops are released for anyone to play, but the license attached decides what a VJ may do with them, and none of this is legal advice. Creative Commons offers six licenses built from four conditions: BY means "Credit must be given to you, the creator," SA means adaptations share the same terms, ND means "No derivatives or adaptations," and NC means "Only noncommercial use of your work is permitted."[^vj-cclic] Creative Commons defines noncommercial as not primarily intended for commercial advantage or monetary compensation, which is the line a paid gig has to be measured against.[^vj-cclic]

Bought loops come with their own terms. Resolume's footage license allows its clips in live performances such as concerts and theater shows, but not in television or film, and not broadcast, recorded or streamed online; the files may sit on at most two computers and may not be modified except as part of a live performance.[^vj-x-resfoot] Resolume has also given away clip packs, including an unreleased Beeple set in its DXV codec with the Cinema 4D project files, under the line "Free as in birds, everyone can download these clips."[^vj-resbeeple] Sampling rules for music are a separate subject, covered at https://flip.cold.fyi/.

[[MODULE:studios]]

### Who is Beeple and why do VJs know his name?

Beeple is Mike Winkelmann, a graphic designer from Charleston, South Carolina, whose work includes short films, Everydays and Creative Commons VJ loops.[^vj-x-beepleabout] His Everydays run from May 1, 2007, with a stated purpose "to help me get better at different things," and after the first year he moved on to Cinema 4D renders.[^vj-x-beepleday][^vj-resbeeple] By January 2018 the series had become an archive of more than 3,000 CGI drawings and animations, and Creative Commons wrote that his "hundreds of CC VJ loops" were sought after.[^vj-ccblog] His own site offers 138 individual clips and five loop packs, released under Creative Commons and "available for both commercial and non-commercial work in ANY form," with audio rights kept by their owners.[^vj-x-beeplevj] His CC-licensed art has been used by Skrillex, Amon Tobin and Taïsto.[^vj-ccblog]
