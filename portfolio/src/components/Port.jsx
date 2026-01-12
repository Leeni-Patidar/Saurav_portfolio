"use client"

import { useState, useRef, useEffect } from "react"
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion"
import emailjs from "@emailjs/browser"

const Port = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [showText, setShowText] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  // Hero scroll animations
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  })

  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0])

  // Detect screen size
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640)
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])
  
  const form = useRef()

  const sendEmail = (e) => {
    e.preventDefault()

    emailjs
      .sendForm(
        "service_zlt45t6",   // from EmailJS dashboard
        "template_cudr49c",  // from EmailJS template
        form.current,
        "bLtK9ngVqi0jwa7qj"    // from EmailJS account (public key)
      )
      .then(
        (result) => {
          console.log("Message Sent ✅", result.text)
          alert("Message sent successfully!")
          form.current.reset()
        },
        (error) => {
          console.log("Error ❌", error.text)
          alert("Something went wrong, please try again.")
        }
      )
    }
  
  return (
    <div className="bg-white text-black">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-gray-200">
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between h-14">
          <a
            href="#home"
            className="font-semibold font-inter tracking-wide text-sm sm:text-base"
          >
            SAURAV
          </a>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8 text-xs sm:text-sm font-medium uppercase">
            <li><a href="#work" className="hover:text-gray-600">Work</a></li>
            <li><a href="#about" className="hover:text-gray-600">About</a></li>
            <li><a href="#contact" className="hover:text-gray-600">Contact</a></li>
          </ul>

          {/* Mobile button */}
          <button
            className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-2xl"
            onClick={() => setIsOpen((v) => !v)}
          >
            {isOpen ? "✖" : "☰"}
          </button>
        </nav>

        {/* Mobile Menu with animation */}
        <AnimatePresence>
          {isOpen && (
            <motion.ul
              className="md:hidden border-t bg-white px-4 py-3 text-sm font-medium uppercase space-y-3"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {["work", "about", "contact"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item}`}
                    className="block hover:text-gray-600"
                    onClick={() => setIsOpen(false)}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        ref={heroRef}
        className="relative min-h-[80svh] md:min-h-[88svh] flex items-center justify-center px-4 sm:px-6"
      >
        {/* Bottom row: animated name + avatar */}
        <motion.div
          className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-0 right-0 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* Name */}
          <motion.p
            className="font-semibold tracking-tight text-4xl sm:text-6xl md:text-8xl lg:text-9xl"
            initial={{ x: 0, scale: 0.9, y: 30 }}
            animate={{ x: isMobile ? "-60%" : "-100%", scale: 1, y: 0 }}
            transition={{ duration: isMobile ? 0.7 : 1, ease: "easeOut" }}
            onAnimationComplete={() => setShowText(true)}
          >
            SAURAV
          </motion.p>

          {/* Profile Image */}
          <motion.img
            src="/profile1.jpg"
            alt="Saurav profile"
            className="w-12 h-12 sm:w-16 sm:h-16 md:w-24 md:h-24 lg:w-32 lg:h-32 rounded-full object-cover shadow-lg ml-3 sm:ml-4"
            initial={{ x: 0, scale: 0.9, y: 30 }}
            animate={{ x: isMobile ? "120%" : "250%", scale: 1, y: 0 }}
            transition={{ duration: isMobile ? 0.7 : 1, ease: "easeOut" }}
          />
        </motion.div>

        {/* Text + Right Action */}
        {showText && (
          <>
            {/* Center Text */}
            <motion.div
              className="text-center font-inter max-w-[90%] sm:max-w-xl"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: isMobile ? 0.6 : 0.8, ease: "easeOut" }}
            >
              <h2 className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-medium leading-tight tracking-[-0.5px] text-black">
                Web Designer <br /> App UI Designer <br /> Graphics Designer
              </h2>
              <p className="text-gray-600 text-sm sm:text-base mt-2">
                For service and software businesses.
              </p>
            </motion.div>

            {/* Right Action */}
            <motion.div
              className="hidden sm:flex absolute right-3 sm:right-6 md:right-10 top-1/2 -translate-y-1/2 flex-col items-end gap-2"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: isMobile ? 0.6 : 0.8, delay: 0.2, ease: "easeOut" }}
            >
              <p className="text-[10px] sm:text-xs text-gray-500">
                *Open to 2 projects
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-5 sm:py-2.5 bg-black text-white rounded-md text-xs sm:text-sm hover:bg-gray-900 transition"
              >
                Schedule a call <span aria-hidden>→</span>
              </a>
            </motion.div>
          </>
        )}
      </section>

      {/* Work Section */}
      <section
        id="work"
        className="relative mx-auto max-w-7xl px-4 sm:px-6 py-20"
      >
        <motion.h3
          className="uppercase text-xs sm:text-sm font-medium mb-3 text-gray-500"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          [Work]
        </motion.h3>

        <motion.h2
          className="text-black font-inter font-medium text-2xl sm:text-4xl md:text-[50px] leading-snug tracking-tight"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <span className="block md:ml-[33%]">
            I help service and software businesses
          </span>
          create memorable, optimised website experiences as quickly as they
          need.
        </motion.h2>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mt-14">
          {[
            { title: "Erp System", meta: "— Saas Product · Case Study", img: "/work1.png", link: "https://www.figma.com/design/HmxYmEibvuzNP8y5CCDmCS/Epr?node-id=101172-13726" },
            { title: "Grievance System", meta: "— Software", img: "/work2.png", link: "https://www.figma.com/design/fx00iBxrRuRN2C0od9WZMv/Grievance-Management-System?node-id=15-3106" },
            { title: "McD Redesign", meta: "— Case Study", img: "/work3.png", link: "https://www.figma.com/design/P7iKqyp17JSc6hDYEVVy3y/McD-app-Redesign?node-id=0-1" },
            { title: "Shop.co", meta: "— E-commerce Website", img: "/work4.png", link: "https://www.figma.com/design/tUvDnVmcNqTmsO2BDG5xlt/Mobile-eCommerce-Clothing-Store-App-Design?node-id=0-1" },
            { title: "IRCTC App Redesign", meta: "— Case Study", img: "/work5.png", link: "https://www.figma.com/design/Nfeh2QeMLir5LRb1iFizW8/irctc?node-id=5-3426" },
            { title: "Blooming Basket", meta: "— Website", img: "/work6.png", link: "https://www.figma.com/design/UJ4qDTUsjVdEFGvbHyQzgL/Untitled?node-id=4-3385&t=wkpmVdCACNFVhxqc-1" }, 
            { title: "Graphic", meta: "— Website", img: "/work7.png", link: "https://www.figma.com/design/HkUeT3YAqeUgkWif5mgMM5/Graphic-designs?node-id=0-1" },
            { title: "Macr government", meta: "— Website", img: "/work8.png", link: "https://www.figma.com/make/HEaAdWoT7tCJsY9nWylWem/Government-Health-Portal-UI-UX?p=f&fullscreen=1" },
            { title: "Medicaps App", meta: "— Case study", img: "/work9.png", link: "https://www.figma.com/design/5tfwiVmgnzRqfB8MRIUARv/Medicaps-app?node-id=0-1&p=f" },
          ].map((card, i) => (
            <a key={i} href={card.link} target="_blank" rel="noopener noreferrer">
              <motion.figure
                className="group cursor-pointer"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
              >
                <img
                  src={card.img}
                  alt={`${card.title} preview`}
                  className="rounded-lg w-full h-auto shadow-md transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <figcaption className="mt-4 font-semibold text-base sm:text-lg">
                  {card.title}{" "}
                  <span className="text-gray-500 font-normal">{card.meta}</span>
                </figcaption>
              </motion.figure>
            </a>
          ))}
        </div>

      </section>

      {/* About Section */}
      <section id="about" className="relative mx-auto max-w-7xl px-4 sm:px-6 py-20">
        <div className="grid lg:grid-cols-[420px,1fr] gap-16 items-start">
          {/* Left */}
          <motion.div
            className="w-full h-80"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img
              src="/profile2.jpg"
              alt="Profile portrait"
              className="w-full h-full rounded-[32px] object-cover"
            />
          </motion.div>

          {/* Right */}
          <motion.div
            className="flex flex-col justify-between h-full"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <header className="mb-10">
              <p className="uppercase text-[11px] tracking-wider text-gray-500">
                [About]
              </p>
              <h2 className="text-black font-inter font-medium text-2xl sm:text-4xl md:text-[50px] leading-snug tracking-tight">
                <span className="block md:ml-[33%]">
                  A designer who started his career
                </span>
                with graphic designing and gradually upgraded to be a ux/ui
                designer.
              </h2>
            </header>

            <div className="grid md:grid-cols-2 gap-12 text-sm leading-relaxed text-gray-700">
              <div>
                <h1 className="text-lg font-semibold mb-3 text-black">
                  Content
                </h1>
                <p>
                  Back in 2019, I was that kid messing around with posters and
                  logos, calling it “graphic design.” I had no idea it would
                  actually stick. <br />
                  <br />
                  Fast forward to my B.Tech in 2022, and suddenly design wasn’t
                  just fun—it was how I saw the world. Now, after apps,
                  websites, and even an ERP dashboard, I’m honestly just
                  obsessed with making stuff look good and feel effortless to
                  use.
                </p>
              </div>
              <div>
                <h1 className="text-lg font-semibold mb-3 text-black">
                  Design / Business
                </h1>
                <p>
                  I found out about the whole “business” thing at 19. I read The
                  Millionaire Fastlane, which sounds like the most get-rich-quick
                  scheme ever, but for real, it actually changed my whole
                  perspective.
                  <br />
                  <br />
                  Ever since, I’ve tried all sorts of things and somehow landed
                  on design. The goal is, and will always be, to retire the
                  people I love and live freely.
                </p>
              </div>
            </div>

            {/* Social + CTA */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 mt-16">
              <div className="flex items-center gap-4">
                <a href="https://www.instagram.com/xo_saurav_14?igsh=MXR3M3QycWNuNnpibg==" className="w-9 h-9 flex items-center justify-center border rounded-full hover:bg-gray-100">
                  <i className="fa-brands fa-instagram text-gray-600"></i>
                </a>
                <a href="https://www.behance.net/kumarshaurya2" className="w-9 h-9 flex items-center justify-center border rounded-full hover:bg-gray-100">
                  <i className="fa-brands fa-behance text-gray-600"></i>
                </a>
                <a href="https://www.linkedin.com/in/kumar-saurav-a1bb95309?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" className="w-9 h-9 flex items-center justify-center border rounded-full hover:bg-gray-100">
                  <i className="fa-brands fa-linkedin-in text-gray-600"></i>
                </a>
                <a href="mailto:msshaurya0914@gmail.com" className="w-9 h-9 flex items-center justify-center border rounded-full hover:bg-gray-100">
                  <i className="fa-regular fa-envelope text-gray-600"></i>
                </a>
              </div>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-black text-white rounded-md text-sm hover:bg-gray-900 transition"
              >
                Schedule a call <span aria-hidden>→</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative w-full bg-white flex justify-center px-4 sm:px-6 py-20">
        <div className="w-full max-w-[1280px] flex flex-col md:flex-row justify-between gap-16">
          {/* Left Text */}
          <div className="flex flex-col gap-8 md:w-1/2">
            <h2 className="text-3xl font-semibold">Let’s work together</h2>
            <p className="text-base font-normal text-gray-600 leading-relaxed">
              Let’s Connect !! I’d love to hear from you! Whether you’re interested in collaborating, have a project in mind, or just want to say hello, feel free to reach out.
            </p>
          </div>

          {/* Right Form */}
          <form
      ref={form}
      onSubmit={sendEmail}
      className="flex flex-col gap-6 md:w-1/2"
    >
      <input
        type="text"
        name="name"
        placeholder="Name"
        required
        className="w-full px-6 py-4 bg-zinc-100 text-zinc-800 font-normal font-['Epilogue'] text-base rounded-md focus:outline-none focus:ring-2 focus:ring-zinc-300"
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        required
        className="w-full px-6 py-4 bg-zinc-100 text-zinc-800 font-normal font-['Epilogue'] text-base rounded-md focus:outline-none focus:ring-2 focus:ring-zinc-300"
      />
      <textarea
        name="message"
        placeholder="Type your message here..."
        rows={6}
        required
        className="w-full px-6 py-4 bg-zinc-100 text-zinc-800 font-normal font-['Epilogue'] text-base rounded-md focus:outline-none focus:ring-2 focus:ring-zinc-300"
      />
      <button
        type="submit"
        className="px-10 py-4 bg-zinc-800 text-white text-xl font-semibold font-['Epilogue'] rounded-md hover:bg-zinc-900 transition"
      >
        Submit
      </button>
    </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative w-full border-t border-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">©2025</p>
          <h1 className="text-2xl md:text-6xl font-semibold tracking-wide">SAURAV</h1>
        </div>
      </footer>
    </div>
  )
}

export default Port
