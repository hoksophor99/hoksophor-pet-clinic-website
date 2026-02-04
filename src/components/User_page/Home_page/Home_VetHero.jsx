import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Dog from '../../../assets/image/Dog.png'
import Emergency_Care from '../../../assets/image/Emergency_Care.png'
import Modern_Equipment from '../../../assets/image/Modern_Equipment.png'
import Veterinarians from '../../../assets/image/Veterinarians.png'



const DOTS = [
  { size: "h-3 w-3", color: "bg-emerald-300/60" },
  { size: "h-2 w-2", color: "bg-amber-300/60" },
  { size: "h-2 w-2", color: "bg-sky-300/50" },
];
export default function Home_VetHero() {
    const navigate = useNavigate();
  return (
    <section className="w-full relative  bg-[#F7FBFA] px-6 py-16">
      <div className="pointer-events-none absolute inset-0 opacity-100">
        {Array.from({ length: 30 }).map((_, i) => {
          const dot = DOTS[i % DOTS.length];

          return (
            <span
              key={i}
              className={`absolute rounded-full ${dot.size} ${dot.color}`}
              style={{
                top: `${Math.random() * 85}%`,
                left: `${Math.random() * 85}%`,
              }}
            />
          );
        })}
      </div>
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-2">
        {/* Left Content */}
        <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-6"
        >
            <h1 className="text-4xl font-bold text-gray-800 md:text-5xl">
            Caring for Your <br />
            <span className="text-[#589D92]">Pet Like Family</span>
            </h1>
            <p className="max-w-md text-gray-600">
            Compassionate veterinary care for your furry family members. We
            treat your pets with the love and expertise they deserve.
            </p>
            <div className="flex flex-wrap gap-4">
            <button 
            onClick={()=>navigate("/book")}
            className="rounded-full bg-[#589D92] px-6 py-3 font-medium text-white shadow transition hover:opacity-90">
            Book Visit
            </button>
            <button className="rounded-full border border-[#589D92] px-6 py-3 font-medium text-[#589D92] transition hover:bg-[#589D92] hover:text-white">
            Learn More
            </button>
            </div>
        </motion.div>


        {/* Right Image */}
        <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative flex justify-center"
        >
            <div className="absolute  h-80 w-80 rounded-full bg-[#589D92]/20 md:h-100 md:w-100" />
            <img
            src={Dog}
            alt="Happy dog"
            className="relative z-10 w-64 md:w-80"
            />
        </motion.div>
        </div>


        {/* Feature Cards */}
        <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mx-auto grid max-w-5xl grid-cols-1 gap-6 rounded-2xl bg-white p-6 shadow-xl md:grid-cols-3"
        >
            <Feature
            title="Experienced Veterinarians"
            desc="Vets you can trust with experience and compassion."
            image={Veterinarians}
            />
            <Feature
            title="Modern Equipment"
            desc="Latest medical technology for accurate treatment."
            image={Modern_Equipment}
            />
            <Feature
            title="Emergency Care"
            desc="Immediate care when your pet needs it most."
            image={Emergency_Care}
            />
        </motion.div>
    </section>
);
}


function Feature({ title, desc, image }) {
return (
    <div className="flex items-start gap-4 rounded-xl p-4 transition hover:bg-[#589D92]/10">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#589D92]/20">
            <img
            src={image}
            alt={title}
            className="h-15 w-15 object-contain"
            />
        </div>
    <div>
        <h3 className="font-semibold text-gray-800">{title}</h3>
        <p className="text-sm text-gray-600">{desc}</p>
    </div>
    </div>
);
}