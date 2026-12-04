export interface Post {
  id: string;
  title: string;
  category: 'Year 1' | 'Year 2' | 'Year 3' | 'Year 4' | 'OJT' | 'Reflection';
  date: string;
  excerpt: string;
  content: string;
}

export const posts: Post[] = [
  // --- YEAR 1 ---
  {
    id: 'year-1',
    title: 'Year 1: The "Hello World" Phase',
    category: 'Year 1',
    date: 'May 15, 2023',
    excerpt: 'From printing my first words to building a functional calculator, my freshman year was all about breaking the ice with code.',
    content: `My first year was a mix of excitement and intimidation. I started with Python, and I still remember the thrill of writing my first "Hello World" program. It felt like magic to make the computer respond to my instructions. Soon after, I built a calculator. That project was my first real exercise in turning a problem into steps: receive input, perform the right operation, and show a useful result.

    Moving to Java introduced a different way of thinking. Learning AWT and frames to build a graphical interface felt like a big leap from writing programs that only used text. I had to consider how someone would interact with the calculator, not just whether the calculation worked. It was an early lesson that a useful program needs both sound logic and a clear interface.

    In the second semester, I worked with C++ and CSS. I created a resume program and a payroll system that calculated employee time and activity, then helped create a website for our school, AISAT. The payroll project connected programming logic to a practical task, while the website gave me a first look at combining structure and visual design.

    Switching between Python, Java, and C++ was challenging because each language required me to adjust how I expressed a solution. I learned to be patient with unfamiliar syntax and to break a larger task into smaller steps. Year 1 gave me the confidence to keep experimenting, even when I did not know the answer right away.`
  },

  // --- YEAR 2 ---
  {
    id: 'year-2',
    title: 'Year 2: Algorithms, Hardware, and Design',
    category: 'Year 2',
    date: 'May 15, 2024',
    excerpt: 'Moving beyond the basics meant tackling Visual Basic, understanding the hardware, and getting creative with Photoshop.',
    content: `My second year pushed me beyond introductory programming and into the systems around it. In Visual Basic, I practiced using variables and language syntax by creating a number generator and a sample interface. Studying algorithms also helped me understand how arrays organize information and why choosing a clear sequence of steps matters when solving a problem.

    We explored operating systems, and I got hands-on experience with Linux, Debian, and Ubuntu. The terminal was frustrating at first because it was unfamiliar, but repeated practice made it easier to follow commands and understand how an operating system responds. PHP classes added another way to connect logic to implementation: I wrote functions and used flowcharts to plan tasks before coding them.

    The second semester shifted from software toward hardware. We studied computer history and assembled hardware configurations. Building a prototype motherboard from parts made the components less abstract and helped me appreciate the physical systems that support the software I write.

    Photoshop and design assignments rounded out the year. Creating advertisements and images showed me that presentation affects how people understand a project. My main lesson from Year 2 was that computing is not only about writing code: algorithms, operating systems, hardware, and visual design all shape the final experience.`
  },

  // --- YEAR 3 ---
  {
    id: 'year-3',
    title: 'Year 3: Virtualization and the Web',
    category: 'Year 3',
    date: 'May 15, 2025',
    excerpt: 'From building 3D monitors in Blender to developing a kiosk interface and installing Windows in VMware, this year was packed with technical exploration.',
    content: `In Year 3, I started connecting computer science concepts to complete systems. We studied the history of the internet, IP addresses, MAC addresses, and DNS. These topics helped me understand that websites depend on networks and services working together, not just the code visible in a browser.

    I also explored 3D modeling in Blender and created a 3D model of a computer monitor. Thinking about the object's shape and structure was very different from programming, and it challenged me to work visually. In another project, we built a kiosk-order interface using Visual Basic in MS Access. Connecting an interface with a database gave me a practical example of how information can move through an application.

    Virtualization and web development shaped the second semester. I practiced installing operating systems in VMware Workstation and made a tutorial about the process. Preparing the tutorial made me revisit each step and explain it clearly, which showed me that understanding a task also means being able to communicate it.

    For our final project, I worked as a frontend developer on a team website. Coordinating my work with the wider project was a new challenge, and it helped me see how individual parts contribute to a complete product. By the end of the year, I had a stronger interest in web development and felt more prepared for OJT.`
  },

  // --- YEAR 4 ---
  {
    id: 'year-4',
    title: 'Year 4: OJT & Thesis',
    category: 'Year 4',
    date: 'September 14, 2026',
    excerpt: 'Embarking on my On-the-Job Training while facing real-world challenges, and culminating in my thesis project.',
    content: `My fourth year brought together a 500-hour On-the-Job Training at Melanars Lending Corporation (MLC) and my thesis project. MLC is a micro-lending corporation undergoing a digital transformation into the IT industry. The OJT gave me a chance to apply what I had learned in school to real systems and work through three different parts of the experience.

    OJT Post 1 — August 10, 2025: Welcome to the Corporate World

    Walking into the office for the first time was intimidating. I was no longer just submitting projects for a grade; I was learning about systems used in a real business. My training ran from August 4 to November 13 and began with an overview of the company's infrastructure. Before I could contribute code, I needed to understand the context in which the systems were used.

    Adapting to a professional environment meant learning to work at a different pace and to take responsibility for understanding requirements. This first stage taught me that technical work starts with listening, observing, and learning how an organization operates.

    OJT Post 2 — September 15, 2025: Diving into Networks and Systems

    A few weeks into my OJT, I was tasked with network and system configurations, which was outside my comfort zone as a student. I learned to manage network setups using Omada and began working with Nginx and Docker Desktop. These responsibilities showed me the infrastructure that supports the applications people use.

    Docker was especially challenging because containers introduced concepts that were new to me. With guidance from my supervisor, I learned how these tools help manage deployment environments. This part of the training taught me to ask questions when I reached an unfamiliar concept and to see software development as work that also depends on networks and systems.

    OJT Post 3 — October 20, 2025: Developing Backend APIs

    The most significant project I worked on was a backend API for a hardware monitoring system. It brought together my earlier experience with web development and databases in a real-world project. The API was responsible for reporting hardware health, so I had to think about efficiency, security, and reliability rather than only whether an endpoint returned a result.

    Integrating the API with frontend systems and testing it taught me to consider how one part of a system affects another. Seeing my code used in a corporate environment was rewarding and gave me confidence in my technical skills.

    Alongside my OJT, I worked on my thesis, "Development of an AI-Based Prototype for Heritage Artifact Damage Progression Monitoring Using Computer Vision & RF Technology." This IoT-based project brought computer vision and RF technology into my final-year work. It also reminded me that a thesis is a long learning process: I needed to apply existing knowledge while continuing to study unfamiliar areas.`
  },

  // --- REFLECTION ---
  {
    id: 'reflection',
    title: 'Final Reflection: From Student to Engineer',
    category: 'Reflection',
    date: 'November 15, 2025',
    excerpt: 'Looking back at my OJT and my thesis, I realize how far I have come since my first "Hello World."',
    content: `Looking back at my years as a Computer Science student, I can see how each stage added a new layer to what I understood. Year 1 taught me to approach problems through code. Year 2 showed me the role of algorithms, operating systems, hardware, and design. Year 3 connected those ideas through networks, databases, virtualization, and team web development.

    My 500 hours at MLC brought those lessons into a professional setting. Learning the company's context, working with network and deployment tools, and contributing to a backend API showed me that software engineering involves more than writing code. It takes patience, communication, testing, and an understanding of the people and systems that depend on the result.

    My thesis on monitoring heritage artifact damage with computer vision and RF technology has pushed me to keep learning in my final year. Balancing that work with OJT has been demanding, but it has also helped me recognize how much I can learn when I stay curious and work through a challenge step by step.

    I began this journey excited by a simple "Hello World." I am finishing it with a broader view of computer science, practical experience, and more confidence in my ability to contribute. I am grateful for the people who supported me and for the challenges that helped me grow, and I look forward to applying these lessons in the next stage of my career.`
  }
];