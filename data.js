/**
 * CENTRALIZED PORTFOLIO DATA STORE (Source of Truth)
 * Edit this file to update portfolio content.
 */

const PORTFOLIO_DATA = {
    "site": {
        "brand": "Maleesha Rajasooriya",
        "title": "Maleesha Rajasooriya | DevOps, software engineering and cyber security"
    },
    "assets": {
        "logo": "assets/images/logo-192.png"
    },
    "personal": {
        "name": "Maleesha Rajasooriya",
        "headline": "DevOps, software engineering and cyber security.",
        "intro": "I build web and mobile systems, automate how they ship, and test who can get into them. IT undergraduate at the University of Kelaniya, Sri Lanka.",
        "email": "maleesharajasooriya@gmail.com",
        "contactNote": "I'm open to IT industry roles and project work in DevOps, software engineering and cyber security.",
        "socials": [
            {
                "name": "GitHub",
                "url": "https://github.com/malasaathere"
            },
            {
                "name": "LinkedIn",
                "url": "https://www.linkedin.com/in/maleesha-rajasooriya"
            }
        ]
    },
    "disciplines": [
        {
            "title": "DevOps",
            "drawing": "loop",
            "description": "I take applications from a laptop to a running cloud service: containers, automated builds, deployments and the fixes that keep them starting cleanly.",
            "tools": [
                "Docker",
                "Docker Compose",
                "GitHub Actions",
                "GitHub Container Registry",
                "Azure App Service",
                "Azure Static Web Apps"
            ],
            "proof": "TaskNova",
            "proofId": "tasknova"
        },
        {
            "title": "Software engineering",
            "drawing": "code",
            "description": "I design databases, write the APIs on top of them and connect the interfaces people use, across web, mobile and desktop.",
            "tools": [
                "TypeScript",
                "JavaScript",
                "Java",
                "Kotlin",
                "SQL",
                "React",
                "Next.js",
                "Node.js",
                "PostgreSQL",
                "MySQL"
            ],
            "proof": "Questline",
            "proofId": "questline"
        },
        {
            "title": "Cyber security",
            "drawing": "lock",
            "description": "I build access control into the system and then write tests that try to break it. I'm also studying networks, vulnerability analysis and secure coding.",
            "tools": [
                "Role-based access",
                "Row-level security",
                "Two-factor login",
                "JWT sessions",
                "Rate limiting",
                "Security testing"
            ],
            "proof": "Questline's security tests",
            "proofId": "questline"
        }
    ],
    "projects": [
        {
            "id": "tasknova",
            "title": "TaskNova",
            "areas": [
                "DevOps",
                "Security"
            ],
            "summary": "A task management system for admins, project managers and collaborators, built by a university team and deployed to Microsoft Azure.",
            "role": "Deployment and backend, in a student team",
            "work": [
                "Moved the backend to Docker and built the GitHub Actions pipeline that publishes the image and deploys it to Azure.",
                "Tracked down production failures on Azure: startup crashes, health probes, port binding, CORS and proxy settings.",
                "Added email delivery for two-factor login codes and system notifications."
            ],
            "stack": [
                "Node.js",
                "Express",
                "React",
                "PostgreSQL",
                "Docker",
                "GitHub Actions",
                "Azure"
            ],
            "flowTitle": "How a change reaches production",
            "flow": [
                {
                    "name": "Push to main",
                    "note": "starts the workflow"
                },
                {
                    "name": "GitHub Actions",
                    "note": "builds the Docker image"
                },
                {
                    "name": "Container Registry",
                    "note": "stores the image"
                },
                {
                    "name": "Azure App Service",
                    "note": "runs the API"
                }
            ],
            "link": "https://github.com/malasaathere/TaskNova2",
            "linkLabel": "TaskNova on GitHub"
        },
        {
            "id": "questline",
            "title": "Questline",
            "areas": [
                "Software",
                "Security"
            ],
            "summary": "A mobile app that turns university work into a game. An AI judge rates each task, and verified focus sessions earn the rewards.",
            "role": "Backend and security testing, in a team of six",
            "work": [
                "Built the server functions that judge tasks, run focus sessions and resolve boss and raid deadlines.",
                "Connected the AI provider, with a provisional rating to fall back on when it is unavailable.",
                "Wrote database and API tests for forbidden writes, strangers reading private tasks, prompt injection and double payouts."
            ],
            "stack": [
                "TypeScript",
                "Deno",
                "Supabase",
                "PostgreSQL",
                "Flutter",
                "Groq"
            ],
            "flowTitle": "How a task is judged",
            "flow": [
                {
                    "name": "Flutter app",
                    "note": "sends the task"
                },
                {
                    "name": "Edge function",
                    "note": "validates the request"
                },
                {
                    "name": "AI judge",
                    "note": "rates the difficulty"
                },
                {
                    "name": "PostgreSQL",
                    "note": "row-level security on every table"
                }
            ],
            "link": "https://github.com/Sithum-BASG/Questline",
            "linkLabel": "Questline on GitHub"
        },
        {
            "id": "imssa",
            "title": "IMSSA Media Platform",
            "areas": [
                "Software"
            ],
            "summary": "One workspace for planning, producing and approving media for the events of a university students' association.",
            "role": "Sole developer",
            "work": [
                "Built separate workspaces for coordinators, designers, media directors and administrators, with access set by role.",
                "Modelled the full review cycle: assign, submit, request a revision, approve.",
                "Set up continuous integration to build and test every change."
            ],
            "stack": [
                "Next.js",
                "TypeScript",
                "Tailwind CSS",
                "Appwrite",
                "GitHub Actions"
            ],
            "image": "assets/images/imssa-media-platform.webp",
            "imageAlt": "IMSSA Media Platform sign-in screen with a workspace for each of four roles",
            "flowTitle": "How a piece of media gets approved",
            "flow": [
                {
                    "name": "Coordinator",
                    "note": "creates the task"
                },
                {
                    "name": "Designer",
                    "note": "uploads a draft"
                },
                {
                    "name": "Media director",
                    "note": "approves or sends it back"
                },
                {
                    "name": "Chief coordinator",
                    "note": "tracks workload and deadlines"
                }
            ]
        },
        {
            "id": "pixel-rent",
            "title": "Pixel Rent",
            "areas": [
                "Software"
            ],
            "summary": "A desktop system for camera rental shops that replaces manual tracking of equipment, customers, bookings and returns.",
            "role": "Developer",
            "work": [
                "Designed the relational database behind the catalogue, bookings and inventory.",
                "Separated data access, business rules and the interface using object-oriented design."
            ],
            "stack": [
                "Java",
                "Swing",
                "JDBC",
                "MySQL"
            ],
            "flowTitle": "How the application is layered",
            "flow": [
                {
                    "name": "Swing interface",
                    "note": "staff screens"
                },
                {
                    "name": "Business logic",
                    "note": "booking and return rules"
                },
                {
                    "name": "JDBC",
                    "note": "data access"
                },
                {
                    "name": "MySQL",
                    "note": "inventory and bookings"
                }
            ]
        }
    ],
    "moreProjects": [
        {
            "title": "Weather Forecast",
            "description": "Android app that validates a city name and shows live conditions from a weather API.",
            "stack": "Kotlin, Retrofit, Coroutines",
            "url": "https://github.com/malasaathere/weatherforecastapp"
        },
        {
            "title": "Campus / Home Zone Checker",
            "description": "Android group project that checks whether you are inside a set area. I built the project foundation and interface.",
            "stack": "Kotlin, Fused Location Provider",
            "url": "https://github.com/malasaathere/Campus-Home-Zone-Checker"
        }
    ],
    "statement": {
        "claim": "It works on my laptop.",
        "question": "Does it survive production?",
        "note": "I work on what comes between those two lines: pipelines, access control and tests."
    },
    "timeline": [
        {
            "year": "2025 – Present",
            "title": "IT Undergraduate",
            "institution": "Department of Industrial Management, University of Kelaniya",
            "description": "Studying information technology with practical work in software development, databases, cyber security and digital systems."
        },
        {
            "year": "2025 – 2026",
            "title": "UI/UX Designer & Systems Developer",
            "institution": "IdeaSprint and independent projects",
            "description": "Built Pixel Rent, and led the interface design and prototyping for CeyLink, a finalist at the IdeaSprint 2025 hackathon."
        },
        {
            "year": "2025 – Present",
            "title": "Assistant Media Director",
            "institution": "Industrial Management Science Students' Association (IMSSA)",
            "description": "Joined as a media coordinator and moved up in 2026. I coordinate the media team, and built the IMSSA Media Platform around its review process."
        },
        {
            "year": "2024 – Present",
            "title": "Freelance Photographer & Videographer",
            "institution": "Independent",
            "description": "Plan, shoot and deliver work for independent clients, from first brief to final files."
        },
        {
            "year": "2010 – 2023",
            "title": "G.C.E. O/L and A/L",
            "institution": "Harischandra National College, Negombo",
            "description": ""
        }
    ],
    "creative": {
        "title": "I also design",
        "description": "I run a design, video and photography practice as Malseography. That practice shapes how I design interfaces.",
        "instagram": "https://www.instagram.com/malseography/"
    },
    "works": [
        {
            "id": "alokana-red-zone-1",
            "title": "Alokana Red Zone I",
            "image": "assets/images/alokana-red-zone-1.webp",
            "imagePositionX": 50,
            "imagePositionY": 40,
            "imageZoom": 1,
            "description": "Concert photography from Alokana Red Zone, with the performer set against a blazing red stage screen.",
            "tags": [
                "Photography",
                "Concert"
            ],
            "link": "",
            "linkLabel": ""
        },
        {
            "id": "kalanthara-poster",
            "title": "Kalanthara",
            "image": "assets/images/kalanthara-poster.webp",
            "imagePositionX": 50,
            "imagePositionY": 50,
            "imageZoom": 1,
            "imageWhole": true,
            "description": "Film poster for Kalanthara, written and directed by Eranga De Silva.",
            "tags": [
                "Graphic Design",
                "Film Poster"
            ],
            "link": "",
            "linkLabel": ""
        },
        {
            "id": "yuganthara-event",
            "title": "Yuganthara I",
            "image": "assets/images/yuganthara-event.webp",
            "imagePositionX": 50,
            "imagePositionY": 50,
            "imageZoom": 1,
            "description": "Live photography from Yuganthara, a concert at the University of Kelaniya, capturing the performers and the stage lighting.",
            "tags": [
                "Photography",
                "Concert"
            ],
            "link": "https://drive.google.com/drive/folders/18S2d30-UFJEDpoOLqnM4zxRf1hksRh7Y",
            "linkLabel": "View Photos"
        },
        {
            "id": "poster-website-shop",
            "title": "Your Website Is Your Shop",
            "image": "assets/images/creative-team-website-as-a-shop.webp",
            "imagePositionX": 50,
            "imagePositionY": 50,
            "imageZoom": 1,
            "imageWhole": true,
            "description": "From a four-part flyer set for The Creative Team, promoting its web design services. This one compares a website to a shopfront with its lights on.",
            "tags": [
                "Graphic Design",
                "Flyer"
            ],
            "link": "",
            "linkLabel": ""
        },
        {
            "id": "poster-slow-pages",
            "title": "Slow Pages Lose People",
            "image": "assets/images/creative-team-slow-pages.webp",
            "imagePositionX": 50,
            "imagePositionY": 50,
            "imageZoom": 1,
            "imageWhole": true,
            "description": "From a four-part flyer set for The Creative Team, promoting its web design services. An hourglass stands for the visitors a slow site loses.",
            "tags": [
                "Graphic Design",
                "Flyer"
            ],
            "link": "",
            "linkLabel": ""
        },
        {
            "id": "poster-custom-design",
            "title": "Templates Blend In",
            "image": "assets/images/creative-team-custom-design.webp",
            "imagePositionX": 50,
            "imagePositionY": 50,
            "imageZoom": 1,
            "imageWhole": true,
            "description": "From a four-part flyer set for The Creative Team, promoting its web design services. One glowing cube stands out from a floor of identical tiles.",
            "tags": [
                "Graphic Design",
                "Flyer"
            ],
            "link": "",
            "linkLabel": ""
        },
        {
            "id": "poster-clear-next-step",
            "title": "Lost Visitors Don’t Buy",
            "image": "assets/images/creative-team-clear-next-step.webp",
            "imagePositionX": 50,
            "imagePositionY": 50,
            "imageZoom": 1,
            "imageWhole": true,
            "description": "From a four-part flyer set for The Creative Team, promoting its web design services. A maze with one clear path shows why the next step matters.",
            "tags": [
                "Graphic Design",
                "Flyer"
            ],
            "link": "",
            "linkLabel": ""
        },
        {
            "id": "hackx-after-movie",
            "title": "hackX After Movie",
            "image": "assets/images/hackx-after-movie.webp",
            "imagePositionX": 50,
            "imagePositionY": 45,
            "imageZoom": 1,
            "description": "The after movie for hackX, the inter-university startup challenge organised by IMSSA at the University of Kelaniya.",
            "tags": [
                "Video Editing",
                "Event"
            ],
            "link": "https://drive.google.com/file/d/1-8Z9bJkIrzpdundIHaR9Ymv_yPQ9vu9U/view?usp=sharing",
            "linkLabel": "Watch Video"
        },
        {
            "id": "alokana-red-zone-2",
            "title": "Alokana Red Zone II",
            "image": "assets/images/alokana-red-zone-2.webp",
            "imagePositionX": 50,
            "imagePositionY": 18,
            "imageZoom": 1,
            "description": "Concert photography from Alokana Red Zone, catching a high point of the show in warm amber light.",
            "tags": [
                "Photography",
                "Concert"
            ],
            "link": "",
            "linkLabel": ""
        },
        {
            "id": "medimate-leaflet",
            "title": "MediMate Leaflet",
            "image": "assets/images/medimate-leaflet.webp",
            "imagePositionX": 50,
            "imagePositionY": 50,
            "imageZoom": 1,
            "description": "A two-sided product leaflet for MediMate, a smart medicine dispenser by Team Zentix, covering its features and how it works.",
            "tags": [
                "Graphic Design",
                "Print"
            ],
            "link": "https://drive.google.com/file/d/1qALap55nTxZIQr5SRwuGpjBELAZxqJQA/view?usp=sharing",
            "linkLabel": "View Leaflet"
        },
        {
            "id": "yuganthara-duet",
            "title": "Yuganthara II",
            "image": "assets/images/yuganthara-duet.webp",
            "imagePositionX": 50,
            "imagePositionY": 50,
            "imageZoom": 1,
            "description": "Two performers in front of a sea of phone lights at Yuganthara, a concert at the University of Kelaniya.",
            "tags": [
                "Photography",
                "Concert"
            ],
            "link": "https://drive.google.com/drive/folders/1SVijPz6oNbpBrAJWicx4iib-QyiKcLeK",
            "linkLabel": "View Photos"
        },
        {
            "id": "sisili-healthcare-video",
            "title": "Sisili Healthcare Video",
            "image": "assets/images/sisili-healthcare-video.webp",
            "imagePositionX": 50,
            "imagePositionY": 50,
            "imageZoom": 1,
            "description": "A promotional motion graphics video presenting Sisili Healthcare’s range of medical products.",
            "tags": [
                "Motion Graphics",
                "After Effects"
            ],
            "link": "https://drive.google.com/file/d/1hhj0hSn-9tPHhWzjm0G66dZLMZvvoZKi/view?usp=sharing",
            "linkLabel": "Watch Video"
        },
        {
            "id": "alokana-red-zone-3",
            "title": "Alokana Red Zone III",
            "image": "assets/images/alokana-red-zone-3.webp",
            "imagePositionX": 50,
            "imagePositionY": 45,
            "imageZoom": 1,
            "description": "Concert photography from Alokana Red Zone, framed low through red haze and stage lights.",
            "tags": [
                "Photography",
                "Concert"
            ],
            "link": "",
            "linkLabel": ""
        },
        {
            "id": "hackx-invitation",
            "title": "hackX 11.0 Invitation",
            "image": "assets/images/hackx-invitation.webp",
            "imagePositionX": 50,
            "imagePositionY": 50,
            "imageZoom": 1,
            "imageWhole": true,
            "description": "Official guest invitation for ideaX, the semi-finals of hackX 11.0.",
            "tags": [
                "Graphic Design",
                "Invitation"
            ],
            "link": "",
            "linkLabel": ""
        },
        {
            "id": "yuganthara-reflection",
            "title": "Yuganthara III",
            "image": "assets/images/yuganthara-reflection.webp",
            "imagePositionX": 50,
            "imagePositionY": 50,
            "imageZoom": 1,
            "description": "A low-light portrait with a mirrored edit from Yuganthara, a concert at the University of Kelaniya.",
            "tags": [
                "Photography",
                "Concert"
            ],
            "link": "https://drive.google.com/drive/folders/1SVijPz6oNbpBrAJWicx4iib-QyiKcLeK",
            "linkLabel": "View Photos"
        }
    ],
    "worksMore": {
        "link": "https://drive.google.com/drive/folders/1FqeEl0A_7ykGFZrnb0BhQtU31UPW54E_?usp=sharing",
        "label": "See More Works"
    },
    "portfolioCategories": [
        {
            "id": "uiux",
            "title": "UI/UX Design",
            "image": "assets/images/uiux-imssa-media-cover.png",
            "imagePositionX": 50,
            "imagePositionY": 50,
            "imageZoom": 1,
            "description": "Selected interface concepts, user flows, prototypes, and design systems focused on clear and useful digital experiences.",
            "tags": [
                "Interface Design",
                "UX Research",
                "Prototyping"
            ],
            "link": "",
            "linkLabel": "Figma Projects Coming Soon"
        },
        {
            "id": "graphic",
            "title": "Graphic Design",
            "image": "assets/images/graphic-design-medimate.jpeg",
            "imagePositionX": 50,
            "imagePositionY": 50,
            "imageZoom": 1,
            "description": "A collection of brand identities, campaign visuals, posters, layouts, and digital artwork created for different audiences.",
            "tags": [
                "Brand Identity",
                "Campaigns",
                "Digital Art"
            ],
            "link": "https://drive.google.com/drive/folders/1u7DXBAZyMSabMvIaDHo2q9j2CmooyVnU?usp=sharing",
            "linkLabel": "View Graphic Design Drive"
        },
        {
            "id": "video",
            "title": "Video Editing",
            "image": "assets/images/video-exposition-cover.png",
            "imagePositionX": 50,
            "imagePositionY": 50,
            "imageZoom": 1,
            "description": "Cinematic edits, promotional content, motion graphics, and short-form stories shaped through pacing, sound, and color.",
            "tags": [
                "Editing",
                "Motion Graphics",
                "Color Grading"
            ],
            "link": "https://drive.google.com/drive/folders/1shXDVRoxvi4vSuMqUnBceEL40YDpJv2_?usp=sharing",
            "linkLabel": "View Video Portfolio Drive"
        },
        {
            "id": "photography",
            "title": "Photography",
            "image": "assets/images/IMG_7169.JPG",
            "imagePositionX": 50,
            "imagePositionY": 31,
            "imageZoom": 1,
            "description": "Portraits, events, environments, and visual moments captured with an emphasis on natural detail and cinematic atmosphere.",
            "tags": [
                "Portraits",
                "Events",
                "Creative Frames"
            ],
            "link": "https://drive.google.com/drive/folders/1dux2UHHflfovbSZ3UkZCIJzDkzWkLR1-?usp=sharing",
            "linkLabel": "View Photography Drive"
        }
    ]
};
