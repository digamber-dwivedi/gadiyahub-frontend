"use client";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LanguagePopupProps {
    show: boolean;
    onSelect: (lang: string) => void;
    onClose: () => void;
    onOpen: () => void; // 👈 to trigger popup from button
}

const LanguagePopup: React.FC<LanguagePopupProps> = ({
    show,
    onSelect,
    onClose,
    onOpen,
}) => {
    return (
        <>
            {/* 🌐 Floating Button */}
            {!show && (
                <motion.div
                    className="fixed bottom-20 right-5 z-[999]"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <button
                        onClick={onOpen}
                        className="flex items-center gap-2 bg-primary text-white p-3 rounded-full shadow-lg hover:bg-primary/90 transition-all duration-200 text-sm sm:text-base"
                    >
                        🌐
                    </button>
                </motion.div>
            )}

            {/* Popup */}
            <AnimatePresence>
                {show && (
                    <motion.div
                        className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    >
                        <motion.div
                            className="bg-white rounded-3xl shadow-2xl p-8 w-[90%] max-w-md relative overflow-hidden text-center border border-gray-100"
                            initial={{ scale: 0.8, opacity: 0, y: 40 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            transition={{ duration: 0.4, ease: 'easeOut' }}
                            onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-3xl blur-2xl pointer-events-none"></div>

                            <motion.h2
                                className="text-2xl font-bold text-gray-800 mb-2 relative z-10"
                                initial={{ y: 10, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.2 }}
                            >
                                Select Your Preferred Language
                            </motion.h2>
                            <p className="text-gray-500 mb-6 text-sm relative z-10">
                                Choose the language you’d like to browse blogs in.
                            </p>

                            <div className="flex flex-col gap-4 relative z-10">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => onSelect("en")}
                                    className="py-3 rounded-xl font-semibold text-gray-800 bg-gradient-to-r from-blue-50 to-blue-100 hover:from-primary hover:to-primary/90 hover:text-white transition-all shadow-sm"
                                >
                                    English
                                </motion.button>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => onSelect("hi")}
                                    className="py-3 rounded-xl font-semibold text-gray-800 bg-gradient-to-r from-orange-50 to-orange-100 hover:from-secondary hover:to-secondary/90 hover:text-white transition-all shadow-sm"
                                >
                                    हिंदी
                                </motion.button>
                            </div>

                            <motion.div
                                className="mt-6 text-xs text-gray-400"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                            >
                                © GadiYaDekho | Your trusted vehicle blog
                            </motion.div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default LanguagePopup;
