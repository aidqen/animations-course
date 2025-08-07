'use client'

import { AnimatePresence, easeOut, motion, useAnimation } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import useMeasure from 'react-use-measure'

import './styles.css'

export function HeightAnimation() {
    const [showExtraContent, setShowExtraContent] = useState(false);
    const [measureRef, measure] = useMeasure()
    const controls = useAnimation()
    console.log("🚀 ~ Example ~ measure:", measure)

    // useEffect(() => {
    //     if (showExtraContent) {

    //         controls.start({
    //             height: "215px",
    //             transition: {
    //                 type: "spring",
    //                 bounce: 0,
    //                 duration: 0.3
    //             }
    //         })
    //     } else {
    //         controls.start({
    //             height: "125px",
    //             transition: {
    //                 type: "spring",
    //                 bounce: 0,
    //                 duration: 0.3
    //             }
    //         })
    //     }
    // }, [showExtraContent, controls])

    return (
        <div className="wrapper">
            <button className="button cursor-pointer" onClick={() => setShowExtraContent((b) => !b)}>
                Toggle height
            </button>

            <motion.div className="element" animate={{ height: measure.height }} >
                <div className="inner" ref={measureRef}>
                    <h1>Fake Family Drawer</h1>
                    <p>
                        This is a fake family drawer. Animating height is tricky, but
                        satisfying when it works.
                    </p>
                    <AnimatePresence >
                        {showExtraContent ? (
                            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0}} transition={{duration:0.1, ease: easeOut}}>This extra content will change the height of the drawer. Some even more content to make the drawer taller and taller and taller...</motion.p>
                        ) : null}
                    </AnimatePresence>
                </div>
            </motion.div>
        </div>
    );
}