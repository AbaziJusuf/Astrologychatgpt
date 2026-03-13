import { useState } from "react";

// ---------------- ZODIAC CALCULATOR ----------------
function getZodiac(dateString){
  const d = new Date(dateString);
  const day = d.getUTCDate();
  const month = d.getUTCMonth()+1;

  const signs=[
    {name:"Capricorn",from:[12,22],to:[1,19]},
    {name:"Aquarius",from:[1,20],to:[2,18]},
    {name:"Pisces",from:[2,19],to:[3,20]},
    {name:"Aries",from:[3,21],to:[4,19]},
    {name:"Taurus",from:[4,20],to:[5,20]},
    {name:"Gemini",from:[5,21],to:[6,20]},
    {name:"Cancer",from:[6,21],to:[7,22]},
    {name:"Leo",from:[7,23],to:[8,22]},
    {name:"Virgo",from:[8,23],to:[9,22]},
    {name:"Libra",from:[9,23],to:[10,22]},
    {name:"Scorpio",from:[10,23],to:[11,21]},
    {name:"Sagittarius",from:[11,22],to:[12,21]}
  ];

  for(const s of signs){
    const [fm,fd]=s.from;
    const [tm,td]=s.to;

    if((month===fm && day>=fd) || (month===tm && day<=td)) return s.name;
  }

  return "Capricorn";
}

// ---------------- REPORT GENERATOR ----------------
function generateReport(sign,name){

  const data={
    Aries:{strength:"fearless leadership",weak:"impulsiveness"},
    Taurus:{strength:"loyal stability",weak:"stubbornness"},
    Gemini:{strength:"communication skills",weak:"restlessness"},
    Cancer:{strength:"emotional intelligence",weak:"over sensitivity"},
    Leo:{strength:"charisma",weak:"need for validation"},
    Virgo:{strength:"analytical thinking",weak:"overthinking"},
    Libra:{strength:"diplomacy",weak:"indecision"},
    Scorpio:{strength:"intuition",weak:"control issues"},
    Sagittarius:{strength:"optimism",weak:"lack of focus"},
    Capricorn:{strength:"discipline",weak:"emotional distance"},
    Aquarius:{strength:"innovation",weak:"detachment"},
    Pisces:{strength:"spiritual sensitivity",weak:"escapism"}
  };

  const p=data[sign];

  return `COSMIC DESTINY REPORT

Name: ${name || "Cosmic Explorer"}
Zodiac Sign: ${sign}

CORE PERSONALITY
You naturally radiate ${p.strength}. People are often drawn to your energy and sense your presence immediately.

YOUR GREATEST STRENGTH
Your natural advantage is ${p.strength}. When you trust this trait, opportunities appear around you.

YOUR MAIN CHALLENGE
Your biggest life lesson revolves around ${p.weak}. Mastering this will unlock your highest potential.

LIFE PATH
Astrologically your birth energy suggests a path of growth through experience and intuition.

FUTURE POTENTIAL
When you align with your strengths and control your weaknesses, you become highly influential to those around you.`;
}

export default function AstrologyBusinessSite(){

const [step,setStep]=useState("landing");
const [birthdate,setBirthdate]=useState("");
const [name,setName]=useState("");
const [email,setEmail]=useState("");
const [sign,setSign]=useState("");
const [report,setReport]=useState("");

function startAnalysis(){

if(!birthdate) return;

const zodiac=getZodiac(birthdate);

setSign(zodiac);

setStep("loading");

setTimeout(()=>{
setStep("paywall");
},2000);

}

function purchaseReport(){

// connect Stripe checkout here

const r=generateReport(sign,name);

setReport(r);

setStep("result");

}

return (

<div className="min-h-screen bg-gradient-to-b from-purple-950 via-black to-purple-900 text-white flex flex-col items-center px-6 py-10">

{/* HERO */}

<h1 className="text-5xl font-bold text-center mb-4">Cosmic Destiny Decoder</h1>

<p className="text-center opacity-80 max-w-xl mb-10">
Discover your hidden personality, strengths, weaknesses and life direction based on your birth energy.
</p>


{/* LANDING FORM */}

{step==="landing" && (

<div className="flex flex-col gap-4 max-w-md w-full">

<input
placeholder="Your name"
className="p-3 rounded text-black"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
type="date"
className="p-3 rounded text-black"
value={birthdate}
onChange={(e)=>setBirthdate(e.target.value)}
/>

<input
placeholder="Email"
className="p-3 rounded text-black"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<button
onClick={startAnalysis}
className="bg-purple-600 hover:bg-purple-700 py-3 rounded-xl font-semibold">
Reveal My Cosmic Blueprint
</button>

<p className="text-sm opacity-60 text-center">127,000+ readings generated</p>

</div>

)}


{/* LOADING */}

{step==="loading" && (

<div className="mt-20 text-center">

<p className="text-xl">Analyzing planetary alignment...</p>

</div>

)}


{/* PAYWALL */}

{step==="paywall" && (

<div className="bg-white text-black p-8 rounded-2xl max-w-lg w-full text-center">

<h2 className="text-2xl font-bold mb-3">Your Zodiac Sign: {sign}</h2>

<p className="mb-6">
Your cosmic personality blueprint is ready.
Unlock the full report to discover your strengths, weaknesses and life direction.
</p>

<div className="text-3xl font-bold mb-4">€4.99</div>

<button
onClick={purchaseReport}
className="bg-black text-white py-3 rounded-xl w-full">
Unlock Full Report
</button>

<p className="text-xs opacity-60 mt-4">Secure checkout • Instant access</p>

</div>

)}


{/* RESULT */}

{step==="result" && (

<div className="bg-white text-black p-8 rounded-2xl max-w-xl whitespace-pre-line">

{report}

{/* UPSELLS */}

<div className="mt-10 border-t pt-6">

<h3 className="font-bold text-lg mb-4">Unlock More Insights</h3>

<div className="grid gap-4">

<button className="border p-3 rounded">Love Compatibility Report €9.99</button>

<button className="border p-3 rounded">Full Life Destiny Report €19.99</button>

<button className="border p-3 rounded">2026 Future Prediction €14.99</button>

</div>

</div>

</div>

)}


{/* MARKETING SECTIONS */}

<div className="mt-20 grid md:grid-cols-3 gap-6 max-w-5xl">

<div className="bg-white/10 p-6 rounded-xl">
<h3 className="font-bold mb-2">Personality Analysis</h3>
<p className="text-sm opacity-80">Understand your natural behavior patterns and emotional profile.</p>
</div>

<div className="bg-white/10 p-6 rounded-xl">
<h3 className="font-bold mb-2">Strength & Weakness Map</h3>
<p className="text-sm opacity-80">Discover what empowers you and what challenges your growth.</p>
</div>

<div className="bg-white/10 p-6 rounded-xl">
<h3 className="font-bold mb-2">Life Direction</h3>
<p className="text-sm opacity-80">Explore the deeper path your birth energy suggests.</p>
</div>

</div>


{/* SOCIAL PROOF */}

<div className="mt-20 max-w-3xl text-center">

<h2 className="text-2xl font-bold mb-6">What Users Say</h2>

<p className="opacity-80">"Surprisingly accurate. It described my personality perfectly."</p>

<p className="opacity-80 mt-3">"The life direction report was incredibly insightful."</p>

</div>


{/* FOOTER */}

<p className="text-xs opacity-50 mt-20">Astrology insights provided for entertainment purposes.</p>

</div>

);
}
