"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import GradientButton from "../GradientButton"
import { ArrowRight } from "lucide-react";

export default function MessageScreen({ onNext }) {
    const [flipped, setFlipped] = useState(false);

    return (
        <div className="px-4 md:px-6 py-10 text-center">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-3xl md:text-5xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-fuchsia-400 to-purple-400 drop-shadow mb-6 leading-tight"
            >
                A Special Message
            </motion.h2>

            <div className="mx-auto relative w-full max-w-3xl flex justify-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className=" h-auto max-w-xl bg-gradient-to-br from-pink-200 via-pink-100 to-pink-50 rounded-2xl shadow-lg p-4 md:p-6 text-center"
                >
                    <p className="text-[#301733] text-base md:text-lg leading-relaxed overflow-y-auto max-h-[400px] pr-2">
                        Happy Birthday, my princess 👑💖

Mere cute motii bhens 😘 — I can’t believe it’s already been a more than a year with you of your smile, your madness, your late-night talks, and your “I’m not moti” arguments 😂💞

You’ve made my world softer, happier, and a lot more beautiful — just by being you. You’re my safe place, my laughter, my peace, and my favorite kind of chaos 😍

On your special day, I just want you to know — I’ll always be your biggest admirer, your no.1 irritator, and your forever partner in all stupidities ❤

I love you endlessly, my princess 💫
Now come here, birthday girl, let’s celebrate you — the most adorable motii bhens in the whole universe 🐮💋
                    </p>
                </motion.div>
            </div>
        </div>
    )
}