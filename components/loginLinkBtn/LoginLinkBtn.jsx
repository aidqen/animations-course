"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import "./styles.css";
import { Spinner } from "../Spinner";

const buttonCopy = {
  idle: "Send me a login link",
  loading: <Spinner size={16} color="rgba(255, 255, 255, 0.65)" />,
  success: "Login link sent!",
};

const variants = {
  initial: { opacity: 0, y: -25 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 25 }
}

export function LoginLinkBtn() {
  const [buttonState, setButtonState] = useState("idle");

  return (
    <div className="outer-wrapper">
      <button
        className="blue-button"
        disabled={buttonState !== "idle"}
        onClick={() => {
          setButtonState("loading");

          setTimeout(() => {
            setButtonState("success");
          }, 1750);

          setTimeout(() => {
            setButtonState("idle");
          }, 3500);
        }}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={buttonState}
            initial="initial"
            animate="visible"
            exit="exit"
            transition={{ type: "spring", bounce: 0, duration: 0.3 }}
            variants={variants}
          >{buttonCopy[buttonState]}</motion.span>
        </AnimatePresence>
      </button>
    </div>
  );
}