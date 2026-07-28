
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <>
      <nav>
        <div className="w-full h-15 font-bold  font-serif text-xl bg-black text-white flex justify-between items-center px-10">
          
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <img
              className="h-10 w-20"
              src="LOGO.png"
              alt="Logo"
            />
          </motion.div>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex gap-5"
          >
            <Link to="/" className="hover:text-cyan-400">
              Home
            </Link>

            <Link to="/about" className="hover:text-cyan-400">
              About
            </Link>

            <Link to="/contact" className="hover:text-cyan-400">
              Contact
            </Link>
          </motion.div>

        </div>
      </nav>
    </>
  );
};

export default Navbar;
