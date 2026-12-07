import systemStructureImage from '../assets/postimages/SystemStructure.jpg';
import guessNumberImage1 from '../assets/postimages/guessnum.png';
import guessNumberImage2 from '../assets/postimages/guessnum2.png';
import eyeChartImage from '../assets/postimages/EyeChart.png';
import m5Ordeniza from '../assets/postimages/M5 - ORDENIZA.jpg';
import gvM4Ordeniza from '../assets/postimages/GV - M4 - ORDENIZA (1).jpg';
import blenderTaskImage from '../assets/postimages/Blendertask.jpg';
import calculatorTaskImage from '../assets/postimages/Calculator.gif';
import loginUiImage from '../assets/postimages/loginUI.jpg';
import cashierTaskImage from '../assets/postimages/Cashierframe.gif';

export interface Post {
  id: string;
  title: string;
  category: 'Year 1' | 'Year 2' | 'Year 3' | 'Year 4' | 'OJT' | 'Reflection';
  tabLabel?: string;
  date: string;
  excerpt: string;
  content: string;
  contentImage?: {
    src: string;
    title: string;
    alt: string;
  };
  contentImages?: {
    title: string;
    images: {
      src: string;
      alt: string;
    }[];
  };
  codePanel?: {
    title: string;
    code: string;
  };
  inlineSections?: {
    insertAfter: string;
    title: string;
    images: {
      src: string;
      alt: string;
      caption?: string;
    }[];
  }[];
}

export const posts: Post[] = [
  // --- YEAR 1 ---
  {
    id: 'year-1',
    title: 'Year 1: The "Hello World" Phase',
    category: 'Year 1',
    date: '2023 - 2024',
    excerpt: 'From my first "Hello World" to calculators and an HTML Eye Chart, my freshman year was about turning ideas into working programs.',
    contentImage: {
      src: eyeChartImage,
      title: 'EYE CHART',
      alt: 'HTML medical eye chart project.',
    },
    codePanel: {
      title: 'Eye Chart Program',
      code: `<!DOCTYPE html>
<html lang="en">
<head>
<h1>Ordeniza Joevpres Jeanor B.</h1>
<br>
<h2>BC2DB</h2>
<br>
<h3>EYE CHART</h3>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Medical Eye Chart</title>
<style>
body {
font-family: Arial, sans-serif;
text-align: center;
}
.chart {
margin: 20px auto;
width: 80%;
}
h1, h2, h3 {
margin: 0;
}
.line {
display: flex;
justify-content: space-between;
margin-bottom: 10px;
}
</style>
</head>
<body>

<div class="chart">
<div class="line">
<h1></h1>
<h1></h1>
<h1>E</h1>
<h1></h1>
<h1></h1>
</div>
<div class="line">
<h1></h1>
<h1></h1>
<h1></h1>
<h1></h1>
<h1>Z</h1>
<h1>L</h1>
<h1>P</h1>
<h1></h1>
<h1></h1>
<h1></h1>
<h1></h1>
</div>
<div class="line">
<h2></h2>
<h2></h2>
<h2></h2>
<h2>C</h2>
<h2>F</h2>
<h2>D</h2>
<h2>E</h2>
<h2></h2>
<h2></h2>
<h2></h2>
</div>
<div class="line">
<h3></h3>
<h3></h3>
<h3>F</h3>
<h3>D</h3>
<h3>O</h3>
<h3>P</h3>
<h3>T</h3>
<h3>E</h3>
<h3></h3>
<h3></h3>
</div>
</div>
</body>
</html>`,
    },
    inlineSections: [
      {
        insertAfter: 'Soon after, I built a calculator. That project was my first real exercise in turning a problem into steps: receive input, perform the right operation, and show a useful result.',
        title: 'CALCULATOR TASK',
        images: [
          {
            src: calculatorTaskImage,
            alt: 'Java calculator application created using BlueJ.',
          },
        ],
      },
      {
        insertAfter: 'The Login UI let me create a working account screen and handle user credentials through Java event handling.',
        title: 'LOGIN UI',
        images: [
          {
            src: loginUiImage,
            alt: 'Java login interface with account fields.',
          },
        ],
      },
      {
        insertAfter: 'The cashier program applied the same GUI concepts to a practical sales task, with fields for items, quantities, totals, and purchase calculations.',
        title: 'CASHIER TASK',
        images: [
          {
            src: cashierTaskImage,
            alt: 'Java cashier interface created using BlueJ.',
          },
        ],
      },
    ],
    content: `My first year was a mix of excitement and intimidation. I started with Python, and I still remember the thrill of writing my first "Hello World" program. It felt like magic to make the computer respond to my instructions. Soon after, I built a calculator. That project was my first real exercise in turning a problem into steps: receive input, perform the right operation, and show a useful result.

    Moving to Java introduced a different way of thinking. I used the BlueJ compiler application to create, compile, and test Java programs. Learning AWT components and frames to build graphical interfaces felt like a big leap from writing programs that only used text. I had to consider how someone would interact with each application, not just whether the programming logic worked.

    My Java calculator task included buttons, input fields, and event-handling code for addition, subtraction, multiplication, and division. I practiced storing values, accepting user input, performing calculations, and displaying a clear result in the interface.

    The Login UI was also created using Java and BlueJ. The Login UI let me create a working account screen and handle user credentials through Java event handling.

    I also developed a cashier program using Java. The cashier program applied the same GUI concepts to a practical sales task, with fields for items, quantities, totals, and purchase calculations.

    In HTML and CSS, I created an eye chart program that arranged the letters E, Z, L, P, C, F, D, O, and T across several lines using a centered chart layout. The heading elements had different sizes, while flexbox aligned the text and spacing across each line. This project taught me how HTML defines document structure and how CSS controls presentation.

    The eye chart helped me understand that web development is not limited to adding text to a page. It also requires planning the page structure, selecting suitable elements, arranging content, and adjusting spacing and typography. I practiced organizing the layout, checking how the browser rendered it, and refining the HTML and CSS until it matched the intended design.

    In the second semester, I also worked with C++ and CSS. I created a resume program and a payroll system that calculated employee time and activity, then helped create a website for our school, AISAT. The payroll project connected programming logic to a practical task, while the website gave me a first look at combining structure and visual design.

    Switching between Python, Java, C++, HTML, and CSS was challenging because each language required me to adjust how I expressed a solution. I learned to be patient with unfamiliar syntax and to break a larger task into smaller steps. Year 1 gave me the confidence to keep experimenting, even when I did not know the answer right away.`
  },

  // --- YEAR 2 ---
  {
    id: 'year-2',
    title: 'Year 2: Algorithms, Visual Basic, Hardware, and Design',
    category: 'Year 2',
    date: '2024 - 2025',
    excerpt: 'Moving beyond the basics meant creating a Guess the Number game in Visual Basic, understanding hardware, and getting creative with Photoshop.',
    contentImages: {
      title: 'GUESS THE NUMBER',
      images: [
        {
          src: guessNumberImage1,
          alt: 'Guess the Number Visual Basic game interface.',
        },
        {
          src: guessNumberImage2,
          alt: 'Second view of the Guess the Number Visual Basic project.',
        },
      ],
    },
    inlineSections: [
      {
        insertAfter: 'The second semester shifted from software toward hardware. We studied computer history and assembled hardware configurations. Building a prototype motherboard from parts made the components less abstract and helped me appreciate the physical systems that support the software I write.',
        title: 'PHOTOSHOP PROJECTS',
        images: [
          {
            src: m5Ordeniza,
            alt: 'Double-exposure portrait with a forest landscape overlay.',
            caption: 'M5 - ORDENIZA',
          },
          {
            src: gvM4Ordeniza,
            alt: 'Black-and-white typographic poster about talent and persistence.',
            caption: 'GV - M4 - ORDENIZA',
          },
        ],
      },
    ],
    content: `My second year pushed me beyond introductory programming and into the systems around it. One of my main Visual Basic tasks was creating a "Guess the Number" game. The program generated a random number and required the player to enter a guess through a graphical interface.

    Developing the game helped me practice variables, comparisons, and conditional statements. I used feedback to guide the player, such as notifying them when a guess was too high or too low. If the number was correct, the program displayed a success result. This task showed me how a simple interface could use logic, events, random-number generation, and user input to create an interactive application.

    The project also taught me to test different conditions. I had to consider repeated guesses, correct answers, and invalid or out-of-range values. Planning the possible outcomes with flowcharts made it easier to organize the logic before writing it in Visual Basic.

    We explored operating systems, and I got hands-on experience with Linux, Debian, and Ubuntu. The terminal was frustrating at first because it was unfamiliar, but repeated practice made it easier to follow commands and understand how an operating system responds. PHP classes added another way to connect logic to implementation: I wrote functions and used flowcharts to plan tasks before coding them.

    The second semester shifted from software toward hardware. We studied computer history and assembled hardware configurations. Building a prototype motherboard from parts made the components less abstract and helped me appreciate the physical systems that support the software I write.

    Photoshop assignments introduced me to digital composition and visual storytelling. For M5 - ORDENIZA, I created a double-exposure-style portrait by combining a human portrait with a forest landscape. I used masking and layer blending to merge the two images while keeping the subject clear.

    For GV - M4 - ORDENIZA, I designed a black-and-white typographic poster. The project focused on arranging text, contrast, visual balance, and a strong message about talent and persistence. Creating both projects showed me how editing tools, image layers, typography, and composition can communicate an idea without code.

    These Photoshop and design assignments rounded out the year. They showed me that presentation affects how people understand a project and how visual choices can strengthen a message. My main lesson from Year 2 was that computing is not only about writing code: algorithms, operating systems, hardware, and visual design all shape the final experience.`
  },

  // --- YEAR 3 ---
  {
    id: 'year-3',
    title: 'Year 3: Virtualization and the Web',
    category: 'Year 3',
    date: '2025 - 2026',
    excerpt: 'From modeling a 3D monitor in Blender to developing a kiosk interface and installing Windows in VMware, this year was packed with technical exploration.',
    contentImage: {
      src: blenderTaskImage,
      title: 'BLENDER PROJECT',
      alt: '3D model of a computer monitor created in Blender.',
    },
    content: `In Year 3, I started connecting computer science concepts to complete systems. We studied the history of the internet, IP addresses, MAC addresses, and DNS. These topics helped me understand that websites depend on networks and services working together, not just the code visible in a browser.

    One of my projects was creating a 3D model of a computer monitor using the Blender application. I built the basic model by shaping the monitor frame and stand, then refined the proportions and details to make the object look more realistic. The task helped me understand 3D modeling concepts such as objects, geometry, dimensions, and camera perspective.

    Working in Blender challenged me to think visually instead of only through code. I had to consider the monitor's size, shape, positioning, and surface appearance. Adjusting the model and previewing it from different angles showed me how a 3D object is constructed and presented in a scene.

    In another project, we built a kiosk-order interface using Visual Basic in MS Access. Connecting an interface with a database gave me a practical example of how information can move through an application.

    Virtualization and web development shaped the second semester. I practiced installing operating systems in VMware Workstation and made a tutorial about the process. Preparing the tutorial made me revisit each step and explain it clearly, which showed me that understanding a task also means being able to communicate it.

    For our final project, I worked as a frontend developer on a team website. Coordinating my work with the wider project was a new challenge, and it helped me see how individual parts contribute to a complete product. By the end of the year, I had a stronger interest in web development and felt more prepared for OJT.`
  },

  // --- YEAR 4 ---
  {
    id: 'year-4',
    title: 'Year 4: OJT & Thesis',
    category: 'Year 4',
    date: '2026 - 2027',
    excerpt: 'Completing my 500-hour OJT while developing RAVEN, an AI-based prototype for heritage artifact damage monitoring.',
    contentImage: {
      src: systemStructureImage,
      title: 'SYSTEM STRUCTURE',
      alt: 'RAVEN system architecture showing the data acquisition, edge processing, storage, and monitoring layers.',
    },
    content: `My fourth year combined a 500-hour On-the-Job Training at Melanars Lending Corporation (MLC) with the development of my research thesis. MLC is a micro-lending corporation undergoing a digital transformation, giving me practical experience in a real professional environment where technical work must also account for business processes, responsibility, and system reliability.

    My thesis is titled "Development of an AI-Based Prototype for Heritage Artifact Damage Progression Monitoring Using Computer Vision & RF Technology." The system is called RAVEN and was designed to support the registration, identification, monitoring, and reporting of damage on ceramic, wood, metallic, and nacre artifacts.

    RAVEN follows a four-layer system architecture. The data acquisition layer uses a camera module and an RF module mounted on a tripod to capture synchronized surface images and internal-condition readings. The edge processing layer uses a Raspberry Pi 4/5 with 8 GB RAM to run the trained AI model and analyze the data locally. The storage layer maintains baseline images, timestamps, sensor readings, damage observations, and progression records. The monitoring and reporting layer compares later captures with the registered baseline and presents the results through an app-based interface.

    The system provides artifact registration and baseline capture, computer vision-based surface damage detection, RF-based internal-condition sensing, damage progression recording and comparison, and monitoring data management. Surface damage is classified according to the material: ceramics and wood may show cracks, scratches, discoloration, or material loss; metals may show corrosion, tarnishing, pitting, oxidation, or staining; and nacre artifacts may show delamination, iridescence loss, cracking, or flaking.

    The prototype uses a lightweight MobileNet-based or anomaly-detection model converted to TensorFlow Lite for on-device inference. OpenCV and TensorFlow Lite support image processing on the Raspberry Pi, while RF data is evaluated using features such as RSSI variance and phase shift. If the RF response is inconclusive on a particular material, RF remains a secondary sensing channel because the computer-vision pipeline remains the primary damage-detection method.

    The development process follows a Modified Waterfall Development Methodology with controlled feedback loops. Requirements analysis, system and hardware-software design, implementation and prototype construction, testing and refinement, and deployment are completed in sequence. The project also uses two formal verification checkpoints: a mid-project gate at the end of Week 2 and an end-to-end system verification during the final days of Week 4.

    RAVEN is evaluated using applicable ISO/IEC 25010:2023 quality characteristics, including Functional Suitability, Performance Efficiency, Compatibility, Interaction Capability, Reliability, Security, Maintainability, Flexibility, and Safety. The evaluation process uses a customized questionnaire completed by respondents with expertise in heritage conservation, AI, damage assessment, RF technology, or edge computing.

    Security and integrity are important parts of the thesis. RAVEN flags a capture that differs significantly from the locked baseline as a possible tampering or theft anomaly, while access to artifact records and monitoring logs is limited to authorized users. All artificial aging tests are performed on test specimens rather than genuine heritage objects.

    Balancing 500 hours of OJT with thesis development made this year a demanding transition from coursework to professional practice. Through RAVEN, I learned to connect research requirements with hardware integration, edge AI, software design, data management, testing, and documentation. Both experiences strengthened my patience, communication, problem-solving, and confidence in contributing to a complete system.`
  },

  // --- OJT POSTS ---
  {
    id: 'ojt-1',
    title: 'OJT Post 1: Welcome to the Corporate World',
    category: 'OJT',
    tabLabel: 'OJT Post 1',
    date: 'August 2026',
    excerpt: 'My first days at MLC were about understanding its infrastructure, business context, and the responsibilities of a professional environment.',
    content: `Walking into the office for the first time was intimidating. I was no longer just submitting projects for a grade; I was learning about systems used in a real business. My training ran from August 4 to November 13 and began with an overview of Melanars Lending Corporation's (MLC) infrastructure. Before I could contribute code, I needed to understand the context in which the systems were used.

    That first look at the company's setup helped me see why technical work has to start with context. The systems were connected to the needs of a micro-lending business, so understanding how the organization operated mattered as much as learning which tools were in place. I had to pay attention, listen, and build a picture of the environment before deciding where my skills could be useful.

    Adapting to a professional environment also meant adjusting to a different pace and taking responsibility for understanding expectations. A classroom project often begins with a defined assignment; workplace tasks require you to learn why the task matters and how it fits into existing work. That shift encouraged me to ask questions and observe how people approached real requirements.

    This first stage gave me a more grounded view of the corporate world. It taught me that contributing well does not always begin with writing code. Sometimes the most useful first step is learning how the organization works, understanding the systems people rely on, and being open to guidance.`
  },
  {
    id: 'ojt-2',
    title: 'OJT Post 2: Hardware Setup and Network Support',
    category: 'OJT',
    tabLabel: 'OJT Post 2',
    date: 'September 2026',
    excerpt: 'In September, I assembled computer parts, configured hardware, repaired system units for other interns, and helped fix LAN and internet connections.',
    content: `In September, my OJT gave me hands-on experience with the computer hardware and network connections people depend on every day. I worked on assembling computer parts and configuring hardware, learning how the pieces come together to make a working system. It was a practical change from focusing mainly on software and gave me a better appreciation for careful, methodical setup.

    I also helped fix system units so other interns could use them. Getting those computers ready meant paying attention to the hardware and making sure each unit was usable for the people who needed it. Knowing that another intern would rely on the machines made the work feel concrete: a properly prepared computer could help someone else continue their own tasks.

    Network support was another part of the month. I worked on fixing LAN cables and internet connection issues, which showed me how connectivity problems can interrupt everyday work. Tracing a problem through the physical connection helped me understand that reliable access depends not only on software, but also on the cables and equipment linking computers to the network.

    These tasks broadened my view of IT support. Assembling components, preparing system units for other interns, and helping restore network access gave me practical experience with the equipment and connections behind a working computer setup. I learned that steady, careful troubleshooting can make a real difference to the people depending on that setup.`
  },
  {
    id: 'ojt-3',
    title: 'OJT Post 3: Developing Backend APIs',
    category: 'OJT',
    tabLabel: 'OJT Post 3',
    date: 'October 2026',
    excerpt: 'Contributing to a hardware-monitoring API taught me to consider reliability, security, testing, and frontend integration.',
    content: `The most significant project I worked on was a backend API for a hardware monitoring system. It brought together my earlier experience with web development and databases in a real-world project. The API was responsible for reporting hardware health, so I had to think about efficiency, security, and reliability rather than only whether an endpoint returned a result.

    Working on a monitoring API made the purpose of backend code feel tangible. The information it returned had to be useful to the rest of the system, not just technically available. That meant considering how the API's behavior could affect the frontend and the people relying on the monitoring information.

    Testing and integrating the API with frontend systems taught me to look beyond one isolated piece of code. A change that works on its own still needs to fit the surrounding application. I became more aware of how important it is to check assumptions, consider failure cases, and think about how other parts of a system will use the data.

    Seeing my code used in a corporate environment was rewarding and gave me confidence in my technical skills. This project also changed how I define a successful implementation: it needs to work, but it should also be dependable, secure, and understandable in the context of the larger system.`
  },

  // --- REFLECTION ---
  {
    id: 'reflection',
    title: 'Final Reflection: From Student to Engineer',
    category: 'Reflection',
    date: 'November 2026',
    excerpt: 'Looking back at my OJT and my thesis, I realize how far I have come since my first "Hello World."',
    content: `Looking back at my years as a Computer Science student, I can see how each stage added a new layer to what I understood. Year 1 taught me to approach problems through code. Year 2 showed me the role of algorithms, operating systems, hardware, and design. Year 3 connected those ideas through networks, databases, virtualization, and team web development.

    My 500 hours at MLC brought those lessons into a professional setting. Learning the company's context, working with network and deployment tools, and contributing to a backend API showed me that software engineering involves more than writing code. It takes patience, communication, testing, and an understanding of the people and systems that depend on the result.

    My thesis on monitoring heritage artifact damage with computer vision and RF technology has pushed me to keep learning in my final year. Balancing that work with OJT has been demanding, but it has also helped me recognize how much I can learn when I stay curious and work through a challenge step by step.

    I began this journey excited by a simple "Hello World." I am finishing it with a broader view of computer science, practical experience, and more confidence in my ability to contribute. I am grateful for the people who supported me and for the challenges that helped me grow, and I look forward to applying these lessons in the next stage of my career.`
  }
];