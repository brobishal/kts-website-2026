import { FaSquareWhatsapp } from "react-icons/fa6";
import { IoMdClose } from "react-icons/io";

import { IoCall } from "react-icons/io5";
import { useState } from "react";

const Chat = () => {
  const [toggleChatOption, setToggleChatOption] = useState(false);

  return (
    <>
      {/* Chat toggle button */}

      {!toggleChatOption && (<div
        className="fixed z-50 flex items-center justify-center gap-3 py-2 transition-all duration-300 ease-linear rounded-lg shadow-lg cursor-pointer px-7 right-5 bottom-5 bg-secondary"
        onClick={() => setToggleChatOption(!toggleChatOption)}
      >

        {/* WhatsApp Icon */}
        <svg
          height="30"
          viewBox="0 0 24 24"
          width="30"
          xmlns="http://www.w3.org/2000/svg"
          id="fi_9458241"
          fill="#fff"
        >
          <g id="Layer_2" data-name="Layer 2">
            <path d="m12 22.3a10.62 10.62 0 0 1 -5.16-1.3.26.26 0 0 0 -.2 0l-3.53 1a1.24 1.24 0 0 1 -1.56-1.55l1.06-3.55a.27.27 0 0 0 0-.19 10.75 10.75 0 1 1 11.69 5.35 11.47 11.47 0 0 1 -2.3.24zm-5.29-2.87a1.85 1.85 0 0 1 .85.22 9.25 9.25 0 1 0 2.9-17.23 9.23 9.23 0 0 0 -6.56 13.58 1.77 1.77 0 0 1 .15 1.35l-.93 3.09 3.09-.93a1.73 1.73 0 0 1 .5-.08z"></path>
            <circle cx="8" cy="12" r="1.25"></circle>
            <circle cx="12" cy="12" r="1.25"></circle>
            <circle cx="16" cy="12" r="1.25"></circle>
          </g>
        </svg>
        <p className="text-white">Need Assistance</p>
      </div>)}

      {toggleChatOption && (
        <div
          className="fixed right-5 bottom-5 z-50 flex items-center justify-center bg-secondary rounded-full h-[80px] w-[80px] shadow-lg cursor-pointer transition-all duration-300 ease-linear"
          onClick={() => setToggleChatOption(!toggleChatOption)}
        >
          {/* WhatsApp Icon */}
          <svg
            id="fi_2961937"
            height="30"
            viewBox="0 0 64 64"
            width="30"
            xmlns="http://www.w3.org/2000/svg"
            fill="#fff"
          >
            <path d="m4.59 59.41a2 2 0 0 0 2.83 0l24.58-24.58 24.59 24.58a2 2 0 0 0 2.83-2.83l-24.59-24.58 24.58-24.59a2 2 0 0 0 -2.83-2.83l-24.58 24.59-24.59-24.58a2 2 0 0 0 -2.82 2.82l24.58 24.59-24.58 24.59a2 2 0 0 0 0 2.82z"></path>
          </svg>
        </div>
      )}

      {/* WhatsApp Options */}
      {toggleChatOption && (
        <ul className="fixed z-50 overflow-hidden text-sm text-black bg-white shadow-xl right-5 bottom-32 w-72 rounded-xl">
          <li className="flex items-center gap-3 p-4 border-b cursor-pointer hover:bg-gray-100">
            <FaSquareWhatsapp className="text-lg text-green-400" />

            <a
              href="https://wa.me/9779851353765"
              target="_blank"
              rel="noreferrer"
              className="text-base"
            >
              for KTS Hospitality
            </a>
          </li>
          <li className="flex items-center gap-3 p-4 border-b cursor-pointer hover:bg-gray-100">
            <FaSquareWhatsapp className="text-lg text-green-400" />

            <a
              href="https://wa.me/9779851319345"
              target="_blank"
              rel="noreferrer"
              className="text-base"
            >
              KTS Caregiver
            </a>
          </li>
          <li className="flex items-center gap-3 p-4 cursor-pointer hover:bg-gray-100">
            <IoCall className="text-lg text-green-400" />
            <a href="tel:+9779851353765" className="text-base">
              Call Us
            </a>
          </li>
        </ul>
      )}
    </>
  );
};

export default Chat;
