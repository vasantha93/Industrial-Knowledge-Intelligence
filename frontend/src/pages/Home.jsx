import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Factory,
  Menu,
  X,
  ArrowRight
} from "lucide-react";
import { useState } from "react";

function Home() {

  const [menuOpen,setMenuOpen]=useState(false);

  return (

<div className="relative overflow-x-hidden bg-slate-950">

{/* Background */}

<div className="absolute inset-0">

<div className="absolute w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px] top-10 left-10 animate-pulse"></div>

<div className="absolute w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[160px] bottom-0 right-0 animate-pulse"></div>

<div className="absolute w-80 h-80 bg-indigo-500/20 rounded-full blur-[100px] top-1/2 left-1/2"></div>

</div>

{/* Navbar */}

<nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/5 border-b border-white/10">

<div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

<div className="flex items-center gap-3">

<div className="bg-cyan-500 p-3 rounded-xl">

<Factory className="text-white"/>

</div>

<h1 className="text-white text-2xl font-bold">

Industrial Knowledge Intelligence

</h1>

</div>

<div className="hidden md:flex gap-8 text-white">

<a href="#home" className="hover:text-cyan-300 transition">

Home

</a>

<a href="#features" className="hover:text-cyan-300 transition">

Features

</a>

<a href="#about" className="hover:text-cyan-300 transition">

About

</a>

<a href="#contact" className="hover:text-cyan-300 transition">

Contact

</a>

</div>

<div className="hidden md:flex gap-4">

<Link
to="/login"
className="px-6 py-3 border border-cyan-400 rounded-xl text-white hover:bg-cyan-500 transition">

Login

</Link>

<button className="px-6 py-3 bg-cyan-500 rounded-xl text-white hover:scale-105 transition">

Sign Up

</button>

</div>

<button
onClick={()=>setMenuOpen(!menuOpen)}
className="md:hidden text-white">

{menuOpen?<X/>:<Menu/>}

</button>

</div>

</nav>

{/* Hero */}

<section
id="home"
className="relative min-h-screen flex items-center justify-center px-8">

<div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

<motion.div

initial={{opacity:0,x:-80}}

animate={{opacity:1,x:0}}

transition={{duration:1}}

>

<h2 className="text-cyan-400 text-xl font-semibold mb-5">

AI Powered Industrial Platform

</h2>

<h1 className="text-7xl font-extrabold text-white leading-tight">

Industrial

<br/>

Knowledge

<br/>

Intelligence

</h1>

<p className="text-gray-300 text-xl mt-8 leading-9">

Search manuals,

SOPs,

maintenance reports,

technical documents,

and industrial knowledge

using Artificial Intelligence.

</p>

<div className="flex gap-5 mt-10">

<Link
to="/login"
className="bg-cyan-500 px-8 py-4 rounded-2xl text-white font-bold flex items-center gap-2 hover:scale-105 transition">

Get Started

<ArrowRight/>

</Link>

<a
href="#about"
className="border border-white text-white px-8 py-4 rounded-2xl hover:bg-white hover:text-black transition">

Learn More

</a>

</div>

</motion.div>

<motion.div

initial={{opacity:0,x:80}}

animate={{opacity:1,x:0}}

transition={{duration:1}}

className="relative">

<div className="bg-white/10 backdrop-blur-xl rounded-[40px] border border-white/10 p-10 shadow-2xl">

<img

src="https://images.unsplash.com/photo-1517048676732-d65bc937f952"

alt="factory"

className="rounded-3xl"/>

</div>

</motion.div>

</div>

</section>
{/* ================= FEATURES ================= */}

<section
  id="features"
  className="relative py-24 px-8 bg-gradient-to-b from-slate-950 to-slate-900"
>

<div className="max-w-7xl mx-auto">

<div className="text-center mb-16">

<h2 className="text-cyan-400 text-lg font-semibold">
FEATURES
</h2>

<h1 className="text-5xl font-bold text-white mt-3">
Powerful AI Features
</h1>

<p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
Industrial Knowledge Intelligence combines Artificial Intelligence,
document management and semantic search into one powerful platform.
</p>

</div>

<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

{/* Card 1 */}

<motion.div
whileHover={{y:-12,scale:1.04}}
className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-xl"
>

<div className="text-5xl mb-5">
🤖
</div>

<h2 className="text-2xl font-bold text-white">
AI Search
</h2>

<p className="text-gray-300 mt-4 leading-8">
Ask questions in natural language and instantly receive answers from
uploaded industrial manuals and SOPs.
</p>

</motion.div>

{/* Card 2 */}

<motion.div
whileHover={{y:-12,scale:1.04}}
className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-xl"
>

<div className="text-5xl mb-5">
📄
</div>

<h2 className="text-2xl font-bold text-white">
Document Management
</h2>

<p className="text-gray-300 mt-4 leading-8">
Upload, organize and manage thousands of manuals,
reports and maintenance documents.
</p>

</motion.div>

{/* Card 3 */}

<motion.div
whileHover={{y:-12,scale:1.04}}
className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-xl"
>

<div className="text-5xl mb-5">
⚡
</div>

<h2 className="text-2xl font-bold text-white">
Instant Retrieval
</h2>

<p className="text-gray-300 mt-4 leading-8">
Find technical knowledge within seconds instead of searching hundreds
of PDF pages manually.
</p>

</motion.div>

{/* Card 4 */}

<motion.div
whileHover={{y:-12,scale:1.04}}
className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-xl"
>

<div className="text-5xl mb-5">
🔒
</div>

<h2 className="text-2xl font-bold text-white">
Secure Platform
</h2>

<p className="text-gray-300 mt-4 leading-8">
Role-based authentication keeps industrial knowledge safe
and accessible only to authorized users.
</p>

</motion.div>

{/* Card 5 */}

<motion.div
whileHover={{y:-12,scale:1.04}}
className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-xl"
>

<div className="text-5xl mb-5">
📊
</div>

<h2 className="text-2xl font-bold text-white">
Analytics
</h2>

<p className="text-gray-300 mt-4 leading-8">
Track uploads, AI searches, document usage and user activity
through interactive dashboards.
</p>

</motion.div>

{/* Card 6 */}

<motion.div
whileHover={{y:-12,scale:1.04}}
className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-xl"
>

<div className="text-5xl mb-5">
🏭
</div>

<h2 className="text-2xl font-bold text-white">
Industrial Ready
</h2>

<p className="text-gray-300 mt-4 leading-8">
Designed for manufacturing, energy,
automation, maintenance and industrial operations.
</p>

</motion.div>

</div>

</div>

</section>
{/* ================= ABOUT ================= */}

<section
  id="about"
  className="relative py-28 px-8 bg-slate-950 overflow-hidden"
>

{/* Floating Glow */}

<div className="absolute w-80 h-80 bg-cyan-500/20 blur-[120px] rounded-full top-0 right-0 animate-pulse"></div>

<div className="absolute w-72 h-72 bg-blue-600/20 blur-[120px] rounded-full bottom-0 left-0 animate-pulse"></div>

<div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

{/* LEFT */}

<motion.div
initial={{opacity:0,x:-100}}
whileInView={{opacity:1,x:0}}
transition={{duration:1}}
viewport={{once:true}}
>

<h4 className="text-cyan-400 font-bold text-lg">
ABOUT IKI
</h4>

<h2 className="text-5xl font-bold text-white mt-5 leading-tight">

Transform Industrial Knowledge

with Artificial Intelligence

</h2>

<p className="text-gray-300 mt-8 leading-9 text-lg">

Industrial Knowledge Intelligence (IKI) is an AI-powered platform that
helps industries organize, search and retrieve technical knowledge
within seconds.

Instead of manually searching hundreds of PDFs,
IKI understands natural language and provides accurate answers
from uploaded industrial documents.

</p>

<div className="grid grid-cols-2 gap-6 mt-10">

<div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:scale-105 transition">

<h3 className="text-cyan-400 text-4xl font-bold">

5000+

</h3>

<p className="text-gray-300 mt-2">

Documents Supported

</p>

</div>

<div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:scale-105 transition">

<h3 className="text-cyan-400 text-4xl font-bold">

95%

</h3>

<p className="text-gray-300 mt-2">

AI Accuracy

</p>

</div>

</div>

</motion.div>

{/* RIGHT */}

<motion.div
initial={{opacity:0,x:100}}
whileInView={{opacity:1,x:0}}
transition={{duration:1}}
viewport={{once:true}}
className="relative"
>

<div className="relative">

{/* Center Circle */}

<div className="w-72 h-72 rounded-full bg-gradient-to-br from-cyan-500 to-blue-700 mx-auto flex items-center justify-center shadow-[0_0_80px_rgba(6,182,212,.5)] animate-pulse">

<div className="text-7xl">
🤖
</div>

</div>

{/* Floating Cards */}

<motion.div
animate={{y:[0,-20,0]}}
transition={{repeat:Infinity,duration:4}}
className="absolute top-0 left-0 bg-white/10 backdrop-blur-xl rounded-2xl px-6 py-4 border border-white/10 shadow-xl"
>

🧠 AI Search

</motion.div>

<motion.div
animate={{y:[0,20,0]}}
transition={{repeat:Infinity,duration:5}}
className="absolute top-10 right-0 bg-white/10 backdrop-blur-xl rounded-2xl px-6 py-4 border border-white/10 shadow-xl"
>

📄 OCR

</motion.div>

<motion.div
animate={{x:[0,-20,0]}}
transition={{repeat:Infinity,duration:6}}
className="absolute bottom-16 left-0 bg-white/10 backdrop-blur-xl rounded-2xl px-6 py-4 border border-white/10 shadow-xl"
>

⚡ Semantic Search

</motion.div>

<motion.div
animate={{x:[0,20,0]}}
transition={{repeat:Infinity,duration:5}}
className="absolute bottom-0 right-0 bg-white/10 backdrop-blur-xl rounded-2xl px-6 py-4 border border-white/10 shadow-xl"
>

🔍 Knowledge Graph

</motion.div>

</div>

</motion.div>

</div>

</section>

{/* ================= TIMELINE ================= */}

<section className="py-24 bg-gradient-to-b from-slate-950 to-slate-900">

<div className="max-w-6xl mx-auto">

<h2 className="text-center text-5xl font-bold text-white mb-20">

How It Works

</h2>

<div className="grid md:grid-cols-4 gap-8">

{[
"Upload Documents",
"AI Processes Files",
"Knowledge Retrieval",
"Instant AI Answers",
].map((item,index)=>(
<motion.div
key={index}
whileHover={{scale:1.08}}
className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/10 text-center relative"
>

<div className="w-16 h-16 mx-auto rounded-full bg-cyan-500 flex items-center justify-center text-2xl font-bold text-white">

{index+1}

</div>

<h3 className="text-white text-xl font-bold mt-6">

{item}

</h3>

<p className="text-gray-400 mt-4">

Industrial AI Workflow

</p>

</motion.div>
))}

</div>

</div>

</section>
{/* ================= WHY CHOOSE US ================= */}

<section className="relative py-28 bg-slate-900 overflow-hidden">

<div className="absolute inset-0">

<div className="absolute w-96 h-96 bg-cyan-500/20 rounded-full blur-[150px] top-20 left-20 animate-pulse"></div>

<div className="absolute w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[180px] bottom-0 right-0 animate-pulse"></div>

</div>

<div className="relative max-w-7xl mx-auto px-8">

<div className="text-center">

<h4 className="text-cyan-400 text-lg font-bold">
WHY CHOOSE IKI
</h4>

<h2 className="text-5xl font-bold text-white mt-5">
Built For Modern Industries
</h2>

<p className="text-gray-400 mt-6 max-w-3xl mx-auto text-lg">
Industrial Knowledge Intelligence reduces document search time
from minutes to seconds using Artificial Intelligence.
</p>

</div>

<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

{[
{
icon:"⚡",
title:"Fast Search",
text:"Find answers instantly from thousands of manuals."
},
{
icon:"🤖",
title:"AI Powered",
text:"Natural language search using intelligent AI."
},
{
icon:"🔒",
title:"Secure",
text:"Role-based authentication and protected documents."
},
{
icon:"☁️",
title:"Cloud Ready",
text:"Accessible anywhere with scalable architecture."
},
].map((item,index)=>(

<motion.div

key={index}

whileHover={{
scale:1.07,
rotate:2
}}

className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/10 p-8 text-center shadow-xl hover:shadow-cyan-500/30 transition-all duration-500"

>

<div className="text-6xl mb-5">

{item.icon}

</div>

<h3 className="text-2xl font-bold text-white">

{item.title}

</h3>

<p className="text-gray-300 mt-5 leading-8">

{item.text}

</p>

</motion.div>

))}

</div>

</div>

</section>

{/* ================= LIVE STATS ================= */}

<section className="py-24 bg-gradient-to-b from-slate-900 to-slate-950">

<div className="max-w-7xl mx-auto px-8">

<div className="grid md:grid-cols-4 gap-8">

{[
["5000+","Industrial Documents"],
["100+","Factories"],
["95%","Search Accuracy"],
["24/7","Availability"],
].map((item,index)=>(

<motion.div

key={index}

whileHover={{scale:1.08}}

className="bg-white/10 backdrop-blur-xl rounded-3xl p-10 border border-white/10 text-center"

>

<h2 className="text-6xl font-extrabold text-cyan-400">

{item[0]}

</h2>

<p className="text-gray-300 mt-5 text-lg">

{item[1]}

</p>

</motion.div>

))}

</div>

</div>

</section>

{/* ================= TESTIMONIALS ================= */}

<section className="py-28 bg-slate-950">

<div className="max-w-7xl mx-auto px-8">

<div className="text-center">

<h2 className="text-5xl font-bold text-white">

What Industries Say

</h2>

<p className="text-gray-400 mt-5">

Trusted by Engineers and Industrial Teams

</p>

</div>

<div className="grid md:grid-cols-3 gap-8 mt-20">

{[
{
name:"Maintenance Engineer",
msg:"IKI reduced our manual search time from 20 minutes to less than 30 seconds."
},
{
name:"Plant Supervisor",
msg:"AI Search helped our team locate SOPs instantly."
},
{
name:"Production Manager",
msg:"One platform for all industrial knowledge. Highly recommended."
},
].map((item,index)=>(

<motion.div

key={index}

whileHover={{y:-12}}

className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/10 p-8"

>

<div className="text-yellow-400 text-3xl">

★★★★★

</div>

<p className="text-gray-300 mt-6 leading-8">

"{item.msg}"

</p>

<h3 className="text-white font-bold mt-8">

{item.name}

</h3>

</motion.div>

))}

</div>

</div>

</section>
{/* ================= CONTACT ================= */}

<section
id="contact"
className="relative py-28 bg-gradient-to-b from-slate-950 to-black overflow-hidden"
>

<div className="absolute w-96 h-96 bg-cyan-500/20 rounded-full blur-[150px] top-0 left-0 animate-pulse"></div>

<div className="max-w-6xl mx-auto px-8 relative">

<div className="text-center">

<h2 className="text-5xl font-bold text-white">
Contact Us
</h2>

<p className="text-gray-400 mt-5 text-lg">
Ready to transform industrial knowledge with AI?
</p>

</div>


<div className="mt-16 grid md:grid-cols-2 gap-10">


<div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-10">

<h3 className="text-3xl font-bold text-white">
Get Started With IKI
</h3>

<p className="text-gray-300 mt-5 leading-8">

Connect your industrial documents,
enable AI search and unlock your
organization's knowledge.

</p>


<button className="mt-8 bg-cyan-500 text-white px-8 py-4 rounded-xl hover:scale-105 transition">

Start Now 🚀

</button>

</div>



<div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-10">

<input
placeholder="Your Name"
className="w-full bg-white/10 border border-white/20 rounded-xl p-4 text-white mb-5 outline-none"
/>


<input
placeholder="Email Address"
className="w-full bg-white/10 border border-white/20 rounded-xl p-4 text-white mb-5 outline-none"
/>


<textarea

placeholder="Message"

className="w-full h-32 bg-white/10 border border-white/20 rounded-xl p-4 text-white outline-none"

/>


<button className="mt-5 w-full bg-blue-600 text-white py-4 rounded-xl hover:bg-blue-700 transition">

Send Message

</button>


</div>


</div>

</div>

</section>



{/* ================= FLOATING AI BUTTON ================= */}


<motion.button

animate={{
y:[0,-10,0]
}}

transition={{
repeat:Infinity,
duration:2
}}

className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-cyan-500 text-white text-3xl shadow-2xl z-50"

>

🤖

</motion.button>



{/* ================= FOOTER ================= */}


<footer className="bg-black border-t border-white/10 py-10">

<div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center">


<h2 className="text-white text-2xl font-bold">

Industrial Knowledge Intelligence

</h2>


<p className="text-gray-400 mt-5 md:mt-0">

© 2026 IKI. AI Powered Industrial Intelligence.

</p>


</div>

</footer>

</div>
  );
}

export default Home;