"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import useMeasure from "react-use-measure";
import "./styles.css";

export function MultiStepForm() {
    const [currentStep, setCurrentStep] = useState(0);
    const [measureRef, measure] = useMeasure()
    const [direction, setDirection] = useState(1)
    console.log("🚀 ~ MultiStepForm ~ measure:", measure.height)

    console.log("🚀 ~ MultiStepForm ~ `${110 * direction}%`:", `${110 * direction}%`)

    const content = useMemo(() => {
        switch (currentStep) {
            case 0:
                return (
                    <>
                        <h2 className="heading">This is step one</h2>
                        <p>
                            Usually in this step we would explain why this thing exists and
                            what it does. Also, we would show a button to go to the next step.
                        </p>
                        <div className="skeletons">
                            <div className="skeleton" style={{ width: 256 }} />
                            <div className="skeleton" style={{ width: 192 }} />
                            <div className="skeleton" />
                            <div className="skeleton" style={{ width: 384 }} />
                        </div>
                    </>
                );
            case 1:
                return (
                    <>
                        <h2 className="heading">This is step two</h2>
                        <p>
                            Usually in this step we would explain why this thing exists and
                            what it does. Also, we would show a button to go to the next step.
                        </p>
                        <div className="skeletons">
                            <div className="skeleton" style={{ width: 256 }} />
                            <div className="skeleton" style={{ width: 192 }} />
                            <div className="skeleton" style={{ width: 384 }} />
                        </div>
                    </>
                );
            case 2:
                return (
                    <>
                        <h2 className="heading">This is step three</h2>
                        <p>
                            Usually in this step we would explain why this thing exists and
                            what it does. Also, we would show a button to go to the next step.
                        </p>
                        <div className="skeletons">
                            <div className="skeleton" style={{ width: 256 }} />
                            <div className="skeleton" style={{ width: 192 }} />
                            <div className="skeleton" style={{ width: 128 }} />
                            <div className="skeleton" style={{ width: 224 }} />
                            <div className="skeleton" style={{ width: 384 }} />
                        </div>
                    </>
                );
        }
    }, [currentStep]);

    return (
        <motion.div className="multi-step-wrapper text-black"
            animate={{ height: measure.height }}
        >
            <motion.div className="multi-step-inner"
                ref={measureRef}
            >
                <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                    <motion.div
                        key={currentStep}
                        variants={variants}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        custom={direction}
                        transition={{ type: 'spring', duration: 0.5, bounce: 0 }}
                    >
                        {content}
                    </motion.div>
                </AnimatePresence>
                <motion.div layout className="actions">
                    <button
                        className="secondary-button cursor-pointer"
                        disabled={currentStep === 0}
                        onClick={() => {
                            if (currentStep === 0) {
                                return;
                            }
                            setDirection(-1)
                            setCurrentStep((prev) => prev - 1);
                        }}
                    >
                        Back
                    </button>
                    <button
                        className="primary-button cursor-pointer"
                        disabled={currentStep === 2}
                        onClick={() => {
                            if (currentStep === 2) {
                                setCurrentStep(0);
                                setDirection(-1)
                                return;
                            }
                            setDirection(1)
                            setCurrentStep((prev) => prev + 1);
                        }}
                    >
                        Continue
                    </button>
                </motion.div>
            </motion.div>
        </motion.div>
    );
}
const variants = {
    initial: (direction) => {
        return { opacity: 0, x: `${110 * direction}%` }
    },
    animate: { opacity: 1, x: 0 },
    exit: (direction) => {
        return { opacity: 0, x: `${-110 * direction}%` }
    }
}