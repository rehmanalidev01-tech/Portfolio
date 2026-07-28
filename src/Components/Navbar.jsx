import { Link } from "react-router-dom"
import { motion } from "framer-motion"

const Navbar = () => {
  return (
    <>
    <nav>
<motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full h-10 bg-black text-white flex justify-baseline items-center gap-5 px-5  ">
<img  className="h-10 w-20" src="LOGO.png" alt="" />
<Link to={"/"}  className="hover:text-cyan-400"  > Home  </Link>
<Link to={"/about"} className="hover:text-cyan-400" > About  </Link>
<Link to={"/contact"} className="hover:text-cyan-400" > Contact </Link>



</motion.div>

    </nav>
    
    
    </>
  )
}

export default Navbar