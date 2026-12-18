/* ==========================================================
   Projects: one entry per project page.
   Each entry fills projects/<slug>.html. Edit the text here.

   slug         file name of the page (projects/<slug>.html) and of the
                cover photo (assets/projects/<slug>.jpg)
   title        the project name. Events in events.js whose "project"
                is this exact title show up on this page.
   match        extra words for the events map. An event whose title or
                detail contains one of these also shows up on this page,
                even if its "project" is empty.
   keywords     topic tags shown on the page. Projects that share
                keywords are listed as related projects.
   tags         the small red line above the title
   summary      one or two sentences under the title
   facts        short "at a glance" lines (label and value)
   description  paragraphs (simple HTML such as <i> is fine)
   people       collaborators: name, role, and an optional url
   publications related papers and datasets
   links        news, websites, data. kind is one of:
                news, site, data, paper, video, award, social
   flickr       Flickr album: id and url (shows a slideshow preview)
   youtube      list of YouTube video ids
   instagram    list of Instagram reel or post links
   photos       extra photos you upload, e.g. "assets/projects/flamenco/1.jpg"
   ========================================================== */

const PROJECT_PAGES = [
  {
    slug: "slowest-wave",
    title: "The Slowest Wave",
    match: ["Slowest Wave", "butoh"],
    keywords: ["Butoh", "Dance", "Mobile Brain-Body Imaging", "EEG microstates", "Hyperscanning", "Live performance", "Open data"],
    tags: "Butoh · Mobile Brain-Body Imaging",
    summary: "Mobile brain-body recordings of professional butoh dancers from rehearsal to public performance, one of the core datasets in my dissertation on EEG microstates.",
    facts: [
      { label: "When", value: "February 2023" },
      { label: "Where", value: "University of Houston, with earlier showings in New York" },
      { label: "With", value: "Vangeline, Dr. Constantina Theofanopoulou and Sadye Paez" }
    ],
    description: [
      "<i>The Slowest Wave</i> is an art-science study of butoh, the Japanese dance form built on extremely slow and controlled movement. Choreographer Vangeline created a 60-minute ensemble piece, and the dancers wore mobile EEG and motion sensors from rehearsals all the way to a public performance.",
      "The dancers were recorded together at the University of Houston in February 2023, ending with a public performance on February 10 at the UH Student Center South Theater, with music by Ray Sweeten and visuals by Badie Khaleghian. Work-in-progress showings took place earlier at Triskelion Arts in Brooklyn and at Gibney Dance in New York.",
      "For my dissertation, these recordings are one of the core datasets. I use EEG microstates to follow how large-scale brain networks switch while the dancers perform. The project has also been covered by <i>The New York Times</i> and <i>The Guardian</i>."
    ],
    people: [
      { name: "Vangeline", role: "Choreographer, Vangeline Theater / New York Butoh Institute", url: "https://www.vangeline.com/research" },
      { name: "Dr. Constantina Theofanopoulou", role: "Co-director, Hunter College, CUNY" },
      { name: "Sadye Paez", role: "Co-director" },
      { name: "Dr. Jose L. Contreras-Vidal", role: "Neuroengineering, NSF IUCRC BRAIN Center, University of Houston" },
      { name: "Ray Sweeten", role: "Composer" },
      { name: "Badie Khaleghian", role: "Visuals" }
    ],
    publications: [
      { year: 2024, title: "Mobile brain imaging in butoh dancers: from rehearsals to public performance",
        authors: "Theofanopoulou C, Paez S, Huber D, Todd E, Ramírez-Moreno MA, Khaleghian B, Muñoz Sánchez A, Barceló L, Gand V, Contreras-Vidal JL.",
        venue: "BMC Neuroscience", url: "https://doi.org/10.1186/s12868-024-00864-1" }
    ],
    links: [
      { kind: "data", label: "Open data on Figshare", url: "https://figshare.com/projects/The_Slowest_Wave/180343" },
      { kind: "news", label: "University of Houston news, January 2023", url: "https://www.uh.edu/news-events/stories/2023/january-2023/01232023-slowest-wave-dance-contreras-vidal.php" },
      { kind: "site", label: "Vangeline's research page", url: "https://www.vangeline.com/research" },
      { kind: "paper", label: "Article in BMC Neuroscience", url: "https://link.springer.com/article/10.1186/s12868-024-00864-1" }
    ],
    flickr: { id: "72177720306372264", url: "https://www.flickr.com/photos/cullencollege/albums/72177720306372264/" }
  },

  {
    slug: "brain-on-nature",
    title: "Brain on Nature",
    match: ["Brain on Nature", "nature-exposure", "nature exposure"],
    keywords: ["Nature", "Neural exposome", "Emotional well-being", "Mobile Brain-Body Imaging", "Meta-analysis", "EEG"],
    tags: "Mobile Brain-Body Imaging · Nature",
    summary: "What does time in nature do to the brain and to how we feel? A meta-analysis of neuroimaging studies and a mobile brain-body imaging study of people walking outdoors.",
    facts: [
      { label: "Review", value: "33 studies, 2,101 participants" },
      { label: "Field study", value: "20 participants, 30-minute outdoor walk" },
      { label: "Published", value: "IJERPH, March 2026" }
    ],
    description: [
      "Brain on Nature studies how the places we spend time in shape brain activity and emotional well-being. It is part of a bigger idea, the <b>neural exposome</b>: mapping how everything in our environment, from green spaces to city streets, leaves a trace on the brain over a lifetime.",
      "In a systematic review and meta-analysis of EEG, fMRI and fNIRS studies, published in 2026 in the <i>International Journal of Environmental Research and Public Health</i>, we pooled 33 studies with 2,101 participants. Exposure to nature was associated with fewer negative emotions, and in healthy participants with more positive emotions. EEG was the most common method across the studies.",
      "In the field study, 20 participants take a 30-minute outdoor walk while we record mobile EEG, motion, audiovisual and environmental data, alongside anxiety and mood scales (STAI and POMS). The University of Houston has shared that next steps include a green corridor in Houston's Third Ward and the university's pollinator gardens."
    ],
    people: [
      { name: "Dr. Jose L. Contreras-Vidal", role: "Principal investigator, NSF IUCRC BRAIN Center" },
      { name: "A. Daube", role: "Co-first author of the meta-analysis" },
      { name: "Diego G. Hernández Solís", role: "Research team" },
      { name: "Debolina Das", role: "Research team" },
      { name: "Claudia Rebeca de Stefano Ramos", role: "Research team" }
    ],
    publications: [
      { year: 2026, title: "A Systematic Review and Meta-Analysis of EEG, fMRI, and fNIRS Studies on the Psychological Impact of Nature on Well-Being",
        authors: "Daube A*, <b>Lima-Carmona YE*</b>, Hernández Solís DG, Contreras-Vidal JL.",
        venue: "International Journal of Environmental Research and Public Health, 23(3), 377", url: "https://doi.org/10.3390/ijerph23030377" }
    ],
    links: [
      { kind: "paper", label: "Article on MDPI", url: "https://www.mdpi.com/1660-4601/23/3/377" },
      { kind: "news", label: "University of Houston news, March 2026", url: "https://www.uh.edu/news-events/stories/2026/march/03242026-contreras-vidal-nature-brain.php" },
      { kind: "news", label: "UH Cullen College of Engineering news", url: "https://www.egr.uh.edu/news/202603/brain-center-finds-exposure-nature-associated-reductions-negative-emotions" },
      { kind: "site", label: "Brain on Nature on Brain on Arts", url: "https://brainonarts.com/brain-on-nature/" }
    ]
  },

  {
    slug: "diabelli-200",
    title: "Diabelli 200",
    match: ["Diabelli"],
    keywords: ["Music", "Live performance", "Neural synchrony", "Hyperscanning", "EEG", "Musiqa"],
    tags: "EEG · Music cognition",
    summary: "The first public concert in which a conductor wore neuroimaging equipment: Dr. Anthony Brandt's 32 variations on Diabelli's waltz, recorded with EEG on stage.",
    facts: [
      { label: "Music", value: "Dr. Anthony Brandt, commissioned by Performing Arts Houston" },
      { label: "On stage", value: "Conductor Molly Turner and pianist Yvonne Chen" },
      { label: "With", value: "Musiqa, Houston" }
    ],
    description: [
      "In 1819 Anton Diabelli asked composers to write a variation on his waltz, and Beethoven answered with a whole set. <i>Diabelli 200</i> is Dr. Anthony Brandt's answer two centuries later: thirty-two new variations on the same theme, written for Musiqa and commissioned by Performing Arts Houston.",
      "Conductor Molly Turner and pianist Yvonne Chen wore 32-channel EEG caps in rehearsal and in performance. It was the first time a conductor wore neuroimaging equipment in a public concert. Composer Badie Khaleghian turned the data into visuals in real time.",
      "With the BRAIN Center team, we study how the performers' brains synchronize with each other. The project also pairs EEG with listeners' ratings of the Diabelli variations to find neural correlates of aesthetic perception, with a planned open data descriptor."
    ],
    people: [
      { name: "Dr. Anthony Brandt", role: "Composer, Artistic Director of Musiqa", url: "https://musiqa.org/musiqa-explorer-diabelli-200-2/" },
      { name: "Molly Turner", role: "Conductor" },
      { name: "Yvonne Chen", role: "Pianist" },
      { name: "Badie Khaleghian", role: "Real-time visuals" },
      { name: "Maxine Annel Pacheco-Ramírez", role: "Neuroengineering, NSF IUCRC BRAIN Center" },
      { name: "Yoshua E. Lima-Carmona", role: "Neuroengineering, NSF IUCRC BRAIN Center" },
      { name: "Aime J. Aguilar-Herrera", role: "Neuroengineering, NSF IUCRC BRAIN Center" },
      { name: "Dr. Jose L. Contreras-Vidal", role: "Neuroengineering, NSF IUCRC BRAIN Center" }
    ],
    links: [
      { kind: "site", label: "Diabelli 200 on Musiqa", url: "https://musiqa.org/musiqa-explorer-diabelli-200-2/" },
      { kind: "video", label: "Watch on YouTube", url: "https://www.youtube.com/watch?v=Q7BxlstP4P0" }
    ],
    youtube: ["Q7BxlstP4P0"]
  },

  {
    slug: "music-in-medicine",
    title: "Music in Medicine",
    match: ["Music in Medicine", "Music-in-Medicine", "Brain on Beethoven"],
    keywords: ["Music", "Health", "Live performance", "Mobile Brain-Body Imaging", "Open data"],
    tags: "Live music · Musicians",
    summary: "Mobile brain-body recordings of professional musicians giving live concerts inside a hospital, with the Music-in-Medicine Initiative at MD Anderson Cancer Center.",
    facts: [
      { label: "With", value: "Dr. Mei Rui, MD Anderson Cancer Center" },
      { label: "Data", value: "Open dataset on Figshare and IEEE Data Descriptions" },
      { label: "Analysis", value: "EEG microstates" }
    ],
    description: [
      "The Music-in-Medicine Initiative at MD Anderson Cancer Center, directed by pianist Dr. Mei Rui, brings live concerts by professional musicians into the hospital. Together we record the musicians' brains and bodies with Mobile Brain-Body Imaging while they give these live concerts in the hospital.",
      "The recordings are shared as an open dataset, described in <i>IEEE Data Descriptions</i>.,
      "The project also traveled to the EBRAINS Summit 2025 in Brussels, where violinist Dr. Stella Chen and pianist Dr. Mei Rui performed <i>Your Brain on Beethoven</i>, an art-science performance."
    ],
    people: [
      { name: "Dr. Mei Rui", role: "Pianist and director, Music-in-Medicine Initiative, MD Anderson Cancer Center", url: "https://www.mdanderson.org/patients-family/diagnosis-treatment/patient-support/music-in-medicine-initiative.html" },
      { name: "Dr. Frederick F. Lang", role: "MD Anderson Cancer Center" },
      { name: "Dr. Stephen Beus", role: "Brigham Young University" },
      { name: "Dr. David Kaplan", role: "UCLA Herb Alpert School of Music" },
      { name: "Maxine Annel Pacheco-Ramírez", role: "Lead author of the data descriptor", url: "https://maxineannelpachecoramirez.github.io/" },
      { name: "Yoshua E. Lima-Carmona", role: "Neuroengineering, NSF IUCRC BRAIN Center" },
      { name: "Pamela A. Alvarez-Portillo", role: "Neuroengineering, NSF IUCRC BRAIN Center" },
      { name: "Antonina Klatka", role: "Neuroengineering, NSF IUCRC BRAIN Center" },
      { name: "Debolina Das", role: "Neuroengineering, NSF IUCRC BRAIN Center" },
      { name: "Aime J. Aguilar-Herrera", role: "Neuroengineering, NSF IUCRC BRAIN Center" },
      { name: "Lianne Sánchez-Rodríguez", role: "Neuroengineering, NSF IUCRC BRAIN Center" },
      { name: "Dr. Jose L. Contreras-Vidal", role: "Principal investigator, NSF IUCRC BRAIN Center" }
    ],
    publications: [
      { year: 2026, title: "Mobile Brain-Body Imaging Recordings of Professional Musicians during Live Concerts",
        authors: "Pacheco-Ramírez MA, Klatka A, Aguilar-Herrera AJ, <b>Lima-Carmona YE</b>, Sanchez-Rodriguez L, Das D, Alvarez-Portillo PS, Lang FF, Beus S, Kaplan D, Rui M, Contreras-Vidal JL.",
        venue: "IEEE Data Descriptions", url: "https://doi.org/10.1109/IEEEDATA.2026.3738517" }
    ],
    links: [
      { kind: "data", label: "Open data on Figshare", url: "https://figshare.com/collections/Music-in-Medicine_Mobile_Brain-Body_Imaging_of_professional_Musicians_during_Live_In-Hospital_Concerts/7982714" },
      { kind: "paper", label: "Article on IEEE Xplore", url: "https://ieeexplore.ieee.org/document/11715719" },
      { kind: "site", label: "Music-in-Medicine Initiative, MD Anderson", url: "https://www.mdanderson.org/patients-family/diagnosis-treatment/patient-support/music-in-medicine-initiative.html" },
      { kind: "news", label: "Your Brain on Beethoven, EBRAINS Summit 2025", url: "https://ebrains.eu/news-and-events/2025/your-brain-on-beethoven-art-meets-science-at-the-ebrains-summit-2025" },
      { kind: "site", label: "Music in Medicine on Brain on Arts", url: "https://brainonarts.com/music-in-medicine/" }
    ]
  },

  {
    slug: "meeting-of-minds",
    title: "Meeting of Minds",
    match: ["Meeting of Minds", "Meeting of the Minds"],
    keywords: ["Dance", "Music", "Hyperscanning", "Live performance", "Neural synchrony", "Musiqa", "Noble Motion"],
    tags: "Dance · Music",
    summary: "An art-science performance with NobleMotion Dance and Musiqa that records two dancers' brains as they move from conflict to cooperation, named Interdisciplinary Collaboration of the Year by Chamber Music America in 2025.",
    facts: [
      { label: "Premiere", value: "January 2024, MATCH, Houston" },
      { label: "With", value: "NobleMotion Dance and Musiqa" },
      { label: "Award", value: "Chamber Music America, Interdisciplinary Collaboration of the Year (2025)" }
    ],
    description: [
      "<i>Meeting of the Minds</i> puts neuroscience on stage. Two dancers from NobleMotion Dance wear mobile EEG caps while they perform a duet that moves from conflict to cooperation, with live music by Musiqa and visuals of their brain activity.",
      "The piece premiered in January 2024 at MATCH in Houston, with choreography by Andy and Dionne Noble, dancers Tyler Orcutt and Lauren Serrano, and music by Anthony Brandt, Badie Khaleghian, Marcus Maroney and Karim Al-Zand. It has since been performed from Houston to the UN AI for Good Global Summit in Geneva and the MARCO museum in Monterrey.",
      "In 2025, Chamber Music America named it Interdisciplinary Collaboration of the Year."
    ],
    people: [
      { name: "NobleMotion Dance", role: "Andy and Dionne Noble, choreography; Tyler Orcutt and Lauren Serrano, dancers" },
      { name: "Musiqa", role: "Music by Anthony Brandt, Badie Khaleghian, Marcus Maroney and Karim Al-Zand", url: "https://musiqa.org/" },
      { name: "Dr. Jose L. Contreras-Vidal", role: "Neuroengineering, NSF IUCRC BRAIN Center" },
      { name: "Maxine Annel Pacheco-Ramírez", role: "Research team", url: "https://maxineannelpachecoramirez.github.io/" }
    ],
    links: [
      { kind: "award", label: "Chamber Music America 2025 awards", url: "https://chambermusicamerica.org/news/cma-2025-award-recipients/" },
      { kind: "news", label: "University of Houston news, January 2024", url: "https://www.uh.edu/news-events/stories/2024/january/01172024-contreras-vidal-meeting-minds-dance-match.php" },
      { kind: "site", label: "Meeting of Minds on Brain on Arts", url: "https://brainonarts.com/meeting-of-minds/" },
      { kind: "video", label: "Watch on YouTube", url: "https://www.youtube.com/watch?v=WME95Q11-rQ" }
    ],
    youtube: ["WME95Q11-rQ"],
    flickr: { id: "72177720314282397", url: "https://www.flickr.com/photos/cullencollege/albums/72177720314282397/" }
  },

  {
    slug: "brainiverse",
    title: "Brainiverse",
    match: ["Brainiverse", "Brainstorm in Color", "Children's Museum"],
    keywords: ["Outreach", "STEAM", "Children", "EEG", "Mobile Brain-Body Imaging", "Brain art"],
    tags: "Outreach · Children",
    summary: "Children wear mobile brain-body imaging technology and use their EEG to control an artistic visualization of their own brain activity, at Children's Museum Houston.",
    facts: [
      { label: "Where", value: "Children's Museum Houston" },
      { label: "Led by", value: "BRAIN-AccelNet Student Network" },
      { label: "Supported by", value: "NSF IUCRC BRAIN Center, Brain Vision, NSF and NIH" }
    ],
    description: [
      "Brainiverse is a hands-on STEAM experience at Children's Museum Houston. Children and families wear EEG caps with motion sensors and use their own brain activity to control an artistic visualization in real time, in English and Spanish.",
      "The event is led by the BRAIN-AccelNet Student Network, which I lead as President, together with Maxine Annel Pacheco-Ramírez, IUCRC BRAIN Center students and our NIH NSAP trainees. Brain Vision supports it with recording equipment.",
      "Our latest edition, <i>Brainstorm in Color: Live Brainwave Art Experience</i>, took place on World Brain Day, July 22, 2026, for children ages 6 to 12."
    ],
    people: [
      { name: "Children's Museum Houston", role: "Host and partner", url: "https://www.cmhouston.org/events/brain-power" },
      { name: "Maxine Annel Pacheco-Ramírez", role: "Co-organizer", url: "https://maxineannelpachecoramirez.github.io/brainiverse/" },
      { name: "Dr. Jose L. Contreras-Vidal", role: "Principal investigator, NSF IUCRC BRAIN Center" },
      { name: "Brain Vision", role: "Equipment sponsor" }
    ],
    links: [
      { kind: "site", label: "Children's Museum Houston event page", url: "https://www.cmhouston.org/events/brain-power" },
      { kind: "site", label: "Brainiverse on Maxine's website", url: "https://maxineannelpachecoramirez.github.io/brainiverse/" }
    ],
    flickr: { id: "72177720334796897", url: "https://www.flickr.com/photos/cullencollege/albums/72177720334796897/" }
  },

  {
    slug: "brain-on-acting",
    title: "Brain on Acting",
    match: ["Brain on Acting", "actor-actor", "actors"],
    keywords: ["Theatre", "Hyperscanning", "Neural synchrony", "Mobile Brain-Body Imaging", "Open data", "Live performance"],
    tags: "Hyperscanning · Theatre",
    summary: "Recording actors' brains and bodies during rehearsal and live performance to study shared neural dynamics between scene partners. The dataset is published in Scientific Data.",
    facts: [
      { label: "With", value: "Director Manuel Flurin Hendry" },
      { label: "Recorded", value: "3 actor pairs, 6 rehearsals, 3 performances" },
      { label: "Published", value: "Scientific Data, 2025" }
    ],
    description: [
      "How do two actors' brains work together inside a scene? With director Manuel Flurin Hendry, we recorded three pairs of acting students through six rehearsals and three performances, along with audience members.",
      "The recordings bring together EEG, eye movements (EOG), heart signals (BVP and heart rate), skin temperature, electrodermal activity, acceleration, five video streams and audio. The full dataset is open and described in <i>Scientific Data</i>.",
      "I presented our work on shared neural dynamics of actor pairs at the Society for Neuroscience 2023 and at InterfaceRice 2024."
    ],
    people: [
      { name: "Manuel Flurin Hendry", role: "Director, first author of the data descriptor" },
      { name: "Dr. Jose L. Contreras-Vidal", role: "Principal investigator, NSF IUCRC BRAIN Center" }
    ],
    publications: [
      { year: 2025, title: "Mobile Brain-Body Imaging and Visual Data of Theatrical Actors During Rehearsal and Performance",
        authors: "Hendry MF, Cruz-Garza JG, Delgado-Jiménez EA, <b>Lima-Carmona YE</b>, Aguilar-Herrera AJ, Ramírez-Moreno MA, Sujatha Ravindran A, Paek AY, Smith M, Kan J, Fors M, Alam A, Liu R, Noble A, Contreras-Vidal JL.",
        venue: "Scientific Data, 12, 1421", url: "https://doi.org/10.1038/s41597-025-05713-2" }
    ],
    links: [
      { kind: "paper", label: "Data descriptor in Scientific Data", url: "https://www.nature.com/articles/s41597-025-05713-2" },
      { kind: "site", label: "Brain on Acting on Brain on Arts", url: "https://brainonarts.com/brain-on-acting/" }
    ],
    flickr: { id: "72157676100846987", url: "https://www.flickr.com/photos/cullencollege/albums/72157676100846987/" }
  },

  {
    slug: "creative-mind",
    title: "Window into the Creative Mind",
    match: ["Window into the Creative Mind", "Creative Mind"],
    keywords: ["Music", "Improvisation", "Creativity", "Live performance", "EEG", "Brain art"],
    tags: "Improvisation · Piano",
    summary: "A live experiment at Rice University's Moody Center for the Arts in which pianist Chelsea de Souza improvised while wearing a mobile EEG cap, with her brain activity visualized in real time.",
    facts: [
      { label: "When", value: "March 20, 2024" },
      { label: "Where", value: "Moody Center for the Arts, Rice University, Houston" },
      { label: "With", value: "Chelsea de Souza and Dr. Anthony Brandt" }
    ],
    description: [
      "What happens in the brain when a musician improvises? In this concert-experiment, pianist Chelsea de Souza improvised in front of an audience at Rice University's Moody Center for the Arts while wearing a mobile EEG cap.",
      "Her improvisations moved from close to the original theme to far away from it, so we could follow how creativity unfolds in the brain in real time. Badie Khaleghian turned her brain activity into live visuals, and composer Dr. Anthony Brandt collaborated on the project."
    ],
    people: [
      { name: "Chelsea de Souza", role: "Pianist", url: "https://chelseadesouza.com/" },
      { name: "Dr. Anthony Brandt", role: "Composer, Rice University" },
      { name: "Badie Khaleghian", role: "Real-time visuals" },
      { name: "Dr. Jose L. Contreras-Vidal", role: "Neuroengineering, NSF IUCRC BRAIN Center" }
    ],
    links: [
      { kind: "news", label: "Rice University news, 2024", url: "https://news.rice.edu/news/2024/window-creative-mind-pioneering-concert-explores-neural-underpinnings-musical" },
      { kind: "site", label: "Moody Center for the Arts event page", url: "https://moody.rice.edu/events/window-creative-mind" }
    ]
  },

  {
    slug: "somo-library",
    title: "SoMo Library",
    match: ["SoMo"],
    keywords: ["Sound", "Movement", "Open data", "Methods", "EEG", "International"],
    tags: "Sound · Movement · Open science",
    summary: "A shared library of sound and movement stimuli, with protocols for stimulus delivery and EEG timing, built with partners in the US and Europe and piloted in Florence, Italy.",
    facts: [
      { label: "Pilot", value: "Florence, Italy, November 2025" },
      { label: "Next", value: "AccelNet Summer School, Florence, June 2026" }
    ],
    description: [
      "The SoMo (Sound and Movement) Library is a shared collection of sound and movement stimuli for brain research, together with protocols for how to deliver each stimulus and keep it precisely in time with the EEG recording.",
      "The goal is that labs in different countries can run the same experiment the same way and share their data. We piloted it in Florence, Italy, in November 2025, and it became one of the tracks of the AccelNet Summer School in Florence in June 2026."
    ],
    people: [
      { name: "Dr. Jose L. Contreras-Vidal", role: "Principal investigator, NSF IUCRC BRAIN Center" },
      { name: "BRAIN-AccelNet partners", role: "Research partners in the US and Europe" }
    ],
    links: []
  },

  {
    slug: "neural-serenades",
    title: "Neural Serenades",
    match: ["Neural Serenades", "Mariachi"],
    keywords: ["Music", "Mariachi", "Aging", "Health", "Live performance", "Mobile Brain-Body Imaging"],
    tags: "Mariachi · Music and aging",
    summary: "A collaboration with Mariachi Sana Sana, a nonprofit that brings live mariachi music to older adults in nursing homes and memory care.",
    facts: [
      { label: "With", value: "Mariachi Sana Sana" }
    ],
    description: [
      "Neural Serenades brings mobile brain-body imaging to live mariachi music. We work with Mariachi Sana Sana, a nonprofit founded by University of Houston students Stephanie Horton and Gail Aflalo that brings mariachi to older adults in nursing homes and memory care communities.",
      "We record the musicians with mobile EEG during live performances to understand what happens in the brain when music is shared with a community."
    ],
    people: [
      { name: "Mariachi Sana Sana", role: "Nonprofit mariachi group, founded by Stephanie Horton and Gail Aflalo" },
      { name: "Dr. Jose L. Contreras-Vidal", role: "Principal investigator, NSF IUCRC BRAIN Center" }
    ],
    links: [],
    flickr: { id: "72177720326132484", url: "https://www.flickr.com/photos/cullencollege/albums/72177720326132484/" }
  },

  {
    slug: "the-flock",
    title: "The Flock",
    match: ["The Flock", "Capacitor"],
    keywords: ["Dance", "Live performance", "International", "Mobile Brain-Body Imaging"],
    tags: "Dance · Florence",
    summary: "A collaboration with choreographer Jodi Lomask and her company Capacitor, presented in Florence, Italy.",
    facts: [
      { label: "With", value: "Jodi Lomask and Capacitor" },
      { label: "Where", value: "Florence, Italy" }
    ],
    description: [
      "<i>The Flock</i> is a collaboration with choreographer Jodi Lomask and her company Capacitor, presented in Florence, Italy, at the <span class=\"todo\">confirm theater name: Teatro Niccolini?</span>"
    ],
    people: [
      { name: "Jodi Lomask", role: "Choreographer, Capacitor" }
    ],
    links: [
      { kind: "social", label: "Watch the reel on Instagram", url: "https://www.instagram.com/reel/DdaVhSfvg6k/" }
    ],
    instagram: ["https://www.instagram.com/reel/DdaVhSfvg6k/"]
  },

  {
    slug: "catrina-monarca",
    title: "La Catrina Monarca",
    match: ["Catrina"],
    keywords: ["Dance", "Sculpture", "AI visuals", "Live performance", "Mobile Brain-Body Imaging", "Nature"],
    tags: "Dance · Sculpture · AI visuals",
    summary: "A multimodal performance by environmental artist Geraldina Interiano Wise, recorded with mobile brain-body imaging and AI-driven visuals, presented at the University of Houston and at UCSF in 2025.",
    facts: [
      { label: "Artist", value: "Geraldina Interiano Wise" },
      { label: "Shown", value: "University of Houston (Oct 2025) and UCSF (Nov 2025)" }
    ],
    description: [
      "<i>La Catrina Monarca</i> is a performance by environmental artist Geraldina Interiano Wise that brings together choreography, a wearable sculpture, classical music, mobile brain-body imaging and AI-driven visuals.",
      "It was presented at the University of Houston on October 29, 2025, and at UCSF's Sandler Auditorium in San Francisco on November 10, 2025."
    ],
    people: [
      { name: "Geraldina Interiano Wise", role: "Environmental artist" },
      { name: "Dr. Jose L. Contreras-Vidal", role: "Neuroengineering, NSF IUCRC BRAIN Center" }
    ],
    links: []
  },

  {
    slug: "brain-on-wine",
    title: "Brain on Wine",
    match: ["Brain on Wine", "wine"],
    keywords: ["Taste", "Senses", "EEG microstates", "EEG"],
    tags: "EEG · Taste",
    summary: "EEG recorded while participants are presented with water and five different wines, analyzed with event-related EEG microstates to see how the brain responds to each one.",
    facts: [
      { label: "Status", value: "New publication coming soon" }
    ],
    description: [
      "How does the brain respond to taste? In Brain on Wine, participants are presented with water and five different wines while we record EEG, and we use event-related EEG microstates to compare the brain's response to each one.",
      "A new publication is on the way. Stay tuned."
    ],
    people: [
      { name: "Dr. Jose L. Contreras-Vidal", role: "Principal investigator, NSF IUCRC BRAIN Center" }
    ],
    links: [
      { kind: "paper", label: "Related paper on IEEE Xplore", url: "https://ieeexplore.ieee.org/document/10394408" }
    ]
  },

  {
    slug: "flamenco",
    title: "Flamenco",
    match: ["Flamenco", "No More Carmens"],
    keywords: ["Dance", "Emotion", "Live performance", "Mobile Brain-Body Imaging", "EEG"],
    tags: "Dance · Emotion",
    summary: "Multimodal recordings of flamenco artist Gabriela Estrada, who choreographed and danced <i>No More Carmens</i>, from rehearsals at the University of Houston to a live performance at UMBC in Baltimore.",
    facts: [
      { label: "Artist", value: "Gabriela Estrada, University of Houston" },
      { label: "Piece", value: "No More Carmens" },
      { label: "Shown", value: "UMBC, Baltimore" }
    ],
    description: [
      "<i>No More Carmens</i> is a flamenco piece choreographed and danced by Gabriela Estrada, who teaches flamenco at the University of Houston.",
      "We recorded her with EEG and other body sensors during rehearsals at the UH School of Theatre &amp; Dance in May and June 2025, leading to a live performance with visuals at UMBC in Baltimore."
    ],
    people: [
      { name: "Gabriela Estrada", role: "Choreographer and dancer, University of Houston" },
      { name: "Dr. Jose L. Contreras-Vidal", role: "Neuroengineering, NSF IUCRC BRAIN Center" }
    ],
    links: []
  }
];

/* Which projects an event belongs to: its "project" (a name or a list
   of names) plus any project whose match words appear in its title or detail. */
function eventProjects(e) {
  const out = new Set([].concat(e.project || []));
  const text = ((e.title || '') + ' ' + (e.detail || '')).toLowerCase();
  PROJECT_PAGES.forEach(p => {
    if ((p.match || []).some(w => text.includes(w.toLowerCase()))) out.add(p.title);
  });
  return [...out];
}
