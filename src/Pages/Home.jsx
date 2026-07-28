import { motion } from "framer-motion"
import { TypeAnimation } from "react-type-animation";

const Home = () => {
  return (
    <>
    <div className="relative w-full h-[30rem] bg-black overflow-hidden">
     {/* Left Hero Section */}
    <div>
  <motion.h1 
  initial={{opacity:0 , X:-50}}
     animate={{opacity:1, x:0}}
     transition={{duration: 0.8}}
  
  
  
  className="text-white text-5xl px-25 py-20 font-bold font-serif">
    Hi, I'm {" "}
    <br />
    <span className="text-cyan-400">
      <TypeAnimation
        sequence={[
          " a Web Developer",
          3000,
          "  a Frontend Developer",
          3000,
          "  a React Developer",
          3000,
        ]}
        wrapper="span"
        speed={50}
        repeat={Infinity}
      />
    </span>
  </motion.h1>
</div>



  {/* Blur Effect */}
  <motion.div 
    
     initial={{opacity:0 , X:-50}}
     animate={{opacity:1, x:0}}
     transition={{duration: 0.8}}

  className="absolute right-50 top-1/2 -translate-y-1/2 w-45 h-70 bg-cyan-400 blur-3xl rounded-4xl rounded-b-none"></motion.div>

  {/* Hero Image */}
  <div className="absolute inset-y-0 right-20 flex items-center">
    <motion.img
     
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}

    
      className="w-110 h-105 object-contain"
      src="HeroImage.png"
      alt="Hero"
    />
  </div>
</div>
    
    
    
    
    
    </>
  )
}

export default Home