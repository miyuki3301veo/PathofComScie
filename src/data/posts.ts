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
    content: `My first semester was a mix of excitement and intimidation. I started with Python, and I still remember the thrill of writing my very first "Hello World" program. It felt like magic that I could make the computer talk! Soon after, our teacher tasked us with creating a calculator program, which was my first real test of logic and problem-solving. 
    
    Transitioning to Java in the same semester was a challenge; learning AWT and frames to build a GUI felt like a massive leap. Creating a visual interface for our calculator project showed me that coding wasn't just about text on a screen—it was about user experience. 
    
    In my second semester, I dove into C++ and CSS, merging backend logic with front-end design to create a resume program and a functional payroll system that calculated employee time and activity. The final hurdle was creating a functional website for our school, AISAT, which was terrifying and exciting. Looking back, Year 1 was the foundation that taught me that every complex program starts with a single, simple line of code.`
  },

  // --- YEAR 2 ---
  {
    id: 'year-2',
    title: 'Year 2: Algorithms, Hardware, and Design',
    category: 'Year 2',
    date: 'May 15, 2024',
    excerpt: 'Moving beyond the basics meant tackling Visual Basic, understanding the hardware, and getting creative with Photoshop.',
    content: `Sophomore year was about expanding my horizons beyond just writing code. First semester introduced me to Visual Basic, where I learned the syntax and variables to create a number generator and a sample interface. At the same time, diving into algorithms forced me to finally understand how arrays work under the hood. We also explored operating systems, where I got hands-on experience with Linux, Debian, and Ubuntu—which was frustrating at first but incredibly rewarding once I got the hang of the terminal. 
    
    My PHP classes taught me how to write functions and create flowcharts for tasks, bridging the gap between logic and implementation. The second semester was a complete shift; we moved from software to hardware, learning the history of computers and actually assembling hardware configurations. I even created a prototype motherboard with parts, which made me appreciate the physical machines running my code. 
    
    Finally, learning Photoshop taught me the value of design. Creating advertisements and images for various tasks reminded me that software needs to look good, not just work well.`
  },

  // --- YEAR 3 ---
  {
    id: 'year-3',
    title: 'Year 3: Virtualization and the Web',
    category: 'Year 3',
    date: 'May 15, 2025',
    excerpt: 'From building 3D monitors in Blender to developing a kiosk interface and installing Windows in VMware, this year was packed with technical exploration.',
    content: `Junior year felt like I was finally becoming an engineer. The first semester started deep in theory with the history of the internet, IP addresses, MAC addresses, and how DNS actually works. I also picked up Blender for 3D modeling, which was a completely different beast; I created a 3D structure of a computer monitor, which taught me spatial thinking. We also created a kiosk order interface using Visual Basic in MS Access, which was my first taste of combining a database with a user interface. 
    
    The second semester was heavily focused on virtualization and web development. I learned to install operating systems inside VMware Workstation, and I even made a tutorial on how to do it—which forced me to truly master the subject. This semester was a turning point for my career: I cooperated in the development of a website as a frontend developer for our final project. This experience solidified my love for web development and gave me the confidence I needed for my upcoming OJT.`
  },

  // --- YEAR 4 ---
  {
    id: 'year-4',
    title: 'Year 4: OJT & Thesis',
    category: 'Year 4',
    date: 'September 14, 2026',
    excerpt: 'Embarking on my On-the-Job Training while facing real-world challenges, and culminating in my thesis project.',
    content: `My fourth year began with a 500-hour On-the-Job Training at Melanars Lending Corporation (MLC), a micro-lending corporation undergoing a digital transformation into the IT industry.

    OJT: Welcome to the Corporate World

    Walking into the office for the first time was intimidating; I was no longer just submitting projects for a grade—I was working on real systems used by real people. My 500-hour journey, which spanned from August 4 to November 13, began with an overview of their infrastructure. I quickly learned that working in a professional environment requires a different kind of discipline than school. I had to adapt to a faster pace and understand the specific business logic of a lending corporation before I could begin writing code.

    OJT: Diving into Networks and Systems

    A few weeks into my OJT, I was tasked with handling network and system configurations, which was completely outside of my comfort zone as a student. I learned how to manage network setups using Omada, which gave me a strong foundation in network infrastructure. But the real challenge came when I started working with Nginx and Docker Desktop.

    Docker was especially tricky; understanding containers felt like learning a new language. However, my supervisor guided me through the process, and I eventually understood how these tools streamline deployment and environment management. This phase of my OJT taught me that the IT industry is vast, and being a software engineer often means understanding the hardware and network layer that supports your software.

    OJT: Developing Backend APIs

    The most significant project I worked on during my OJT was developing a backend API for a hardware monitoring system. This was the culmination of everything I had learned in Year 3 about web development and database management, now applied in a real-world setting.

    I had to ensure the API was efficient, secure, and reliable, as it was responsible for reporting on the health of the hardware. Integrating the API with the frontend systems and testing it thoroughly taught me more about software engineering than any textbook could. Seeing my code actively used in a corporate environment was the most rewarding experience of my college career, and it gave me a huge confidence boost in my technical skills.

    Alongside my OJT, I worked on my thesis: "Development of an AI-Based Prototype for Heritage Artifact Damage Progression Monitoring Using Computer Vision & RF Technology." This IoT-based system for heritage artifact monitoring required me to apply my knowledge of computer vision and RF technology, pushing me to keep learning in my final year.`
  },

  // --- REFLECTION ---
  {
    id: 'reflection',
    title: 'Final Reflection: From Student to Engineer',
    category: 'Reflection',
    date: 'November 15, 2025',
    excerpt: 'Looking back at my OJT and my thesis, I realize how far I have come since my first "Hello World."',
    content: `Looking back at my 500 hours at MLC, I am incredibly grateful for the experience. It bridged the gap between the theoretical concepts I learned in school and the practical, real-world application of those skills. I went from writing simple scripts to building backend APIs and understanding network configurations, and I did it with the support of a team that treated me like a real colleague. 
    
    Alongside my OJT, I am also working on my thesis: "Development of an AI-Based Prototype for Heritage Artifact Damage Progression Monitoring Using Computer Vision & RF Technology." This IoT-based system for heritage artifact monitoring has required me to apply my knowledge of computer vision and RF technology, pushing me to learn new things even in my final year. 
    
    Through all the late nights debugging, the hardware assemblies, and the virtual machines, I have grown from a nervous freshman into a confident aspiring IT professional. The journey wasn't always easy, but every challenge was a stepping stone that prepared me for the industry. I am ready for what comes next.`
  }
];