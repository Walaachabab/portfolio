'use client'
import { AiOutlineOrderedList, AiOutlineClose } from "react-icons/ai"; 
import Link from "next/link";
import { BiMailSend } from "react-icons/bi";
import { AiOutlineWhatsApp } from "react-icons/ai";
import { BsLinkedin } from "react-icons/bs";
import { AiOutlineGithub } from "react-icons/ai";
import { useState, useEffect } from "react";

export default function Header() {
const [showLinks,setShowLinks] = useState(false);

const toggle=()=>{
  setShowLinks(!showLinks)
}

// Close menu when clicking outside
useEffect(() => {
  const handleClickOutside = (event) => {
    if (showLinks && !event.target.closest('.mobile-menu-container')) {
      setShowLinks(false);
    }
  };
  
  if (showLinks) {
    document.addEventListener('click', handleClickOutside);
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = 'unset';
  }
  
  return () => {
    document.removeEventListener('click', handleClickOutside);
    document.body.style.overflow = 'unset';
  };
}, [showLinks]);

  const socialLinks = [
    {
      icon: <AiOutlineGithub />,
      label: "GitHub",
      href: "https://github.com/Walaachabab",
      color: "hover:bg-gray-800 hover:text-white",
      bgColor: "bg-gray-700"
    },
    {
      icon: <BsLinkedin />,
      label: "LinkedIn",
      href: "https://linkedin.com/in/walaa-saad-695109206",
      color: "hover:bg-blue-600 hover:text-white",
      bgColor: "bg-blue-500"
    },
    {
      icon: <AiOutlineWhatsApp />,
      label: "WhatsApp",
      href: "https://wa.me/+966581701023",
      color: "hover:bg-green-500 hover:text-white",
      bgColor: "bg-green-400"
    },
    {
      icon: <BiMailSend />,
      label: "Email",
      href: "mailto:alwala20172017@gmail.com?subject=Hello&body=I%20wanted%20to%20get%20in%20touch%20with%20you.",
      color: "hover:bg-red-500 hover:text-white",
      bgColor: "bg-red-400"
    }
  ];

  return (
    <>
      <div className="relative p-5">
       {/* Mobile Menu Button */}
       <div 
         className="block lg:hidden absolute right-0 my-1 mx-5 text-2xl cursor-pointer z-30 transition-transform duration-300 hover:scale-110"
         onClick={toggle}
       >
       {showLinks ? <AiOutlineClose /> : <AiOutlineOrderedList />}
       </div>

        <div className="h-10 flex w-full lg:w-auto justify-start lg:justify-between items-start lg:items-center gap-8 lg:gap-0">
          <div>
            <Link 
              className="text-xl lg:text-[1.9rem] font-bold lg:font-semibold text-black lg:text-[rgba(54,54,54,0.856)]" 
              href={"/"}
            >
              <span>Walaa Alrashidi </span>
            </Link>
          </div>
          <div className="flex justify-center items-center gap-5">
            <Link 
              className="text-lg lg:text-xl font-medium lg:font-semibold text-black lg:text-[rgba(54,54,54,0.856)]" 
              href={"/projects"}
            >
              Projects
            </Link>
            
            {/* Desktop Social Links */}
            <div className="hidden lg:flex gap-4">
              {socialLinks.map((link, index) => (
                <span key={index} className="block text-2xl font-semibold text-[rgba(54,54,54,0.856)]">
                  <a 
                    href={link.href} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-[rgba(54,54,54,0.856)] transition-colors duration-200 hover:text-gray-700"
                  >
                    {link.icon}
                  </a>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {showLinks && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-20 transition-opacity duration-300"
          onClick={toggle}
        />
      )}

      {/* Mobile Social Menu */}
      <div className="mobile-menu-container">
        <div 
          className={`lg:hidden fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-gradient-to-b from-white via-gray-50 to-white shadow-2xl z-30 transform transition-transform duration-300 ease-in-out ${
            showLinks ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Menu Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-[rgb(253,196,53)] to-yellow-400">
            <h2 className="text-2xl font-bold text-gray-800">Connect With Me</h2>
            <button
              onClick={toggle}
              className="text-2xl text-gray-700 hover:text-gray-900 transition-colors duration-200"
            >
              <AiOutlineClose />
            </button>
          </div>

          {/* Social Links List */}
          <div className="p-6 space-y-4 mt-4">
            {socialLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-4 p-4 rounded-xl bg-white border-2 border-gray-200 shadow-md transition-all duration-300 ${link.color} group`}
                style={{
                  animationDelay: `${index * 100}ms`,
                  animation: showLinks ? 'slideInRight 0.4s ease-out forwards' : 'none'
                }}
              >
                <div className={`${link.bgColor} text-white p-3 rounded-full text-2xl group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  {link.icon}
                </div>
                <span className="text-lg font-semibold text-gray-700 group-hover:text-white transition-colors duration-300">
                  {link.label}
                </span>
                <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </a>
            ))}
          </div>

          {/* Footer */}
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-r from-gray-100 to-gray-50 border-t border-gray-200">
            <p className="text-center text-sm text-gray-600">
              Let's build something amazing together!
            </p>
          </div>
        </div>
      </div>

    </>
  );
}
