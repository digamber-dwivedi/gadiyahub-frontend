"use client";
import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  FiHeart,
  FiMessageSquare,
  FiSend,
  FiX,
  FiUser,
  FiMoreVertical,
  FiShare2,
} from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

interface Comment {
  text: string;
  timestamp: Date;
}

const BlogActions = () => {
  const [likeCount, setLikeCount] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [heartBursts, setHeartBursts] = useState<number[]>([]);
  const [isCommentOpen, setIsCommentOpen] = useState(false);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [menuOpenIndex, setMenuOpenIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (isCommentOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isCommentOpen]);

  // Load like state
  useEffect(() => {
    const liked = localStorage.getItem("blog-liked");
    if (liked === "true") setIsLiked(true);
  }, []);

  const handleLike = () => {
    if (!isLiked) {
      setIsLiked(true);
      setLikeCount((prev) => prev + 1);
      localStorage.setItem("blog-liked", "true");

      const id = Date.now();
      setHeartBursts((prev) => [...prev, id]);
      setTimeout(() => setHeartBursts((prev) => prev.filter((i) => i !== id)), 2000);
    } else {
      setIsLiked(false);
      setLikeCount((prev) => Math.max(prev - 1, 0));
      localStorage.setItem("blog-liked", "false");
    }
  };

  const handleShare = () => {
    const shareData = {
      title: document.title,
      text: "Check out this blog!",
      url: window.location.href,
    };
    if (navigator.share)
      navigator.share(shareData).catch((err) => console.log(err));
    else if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied!");
    } else {
      alert("Copy link manually: " + window.location.href);
    }
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    if (editIndex !== null && comments[editIndex]) {
      const updated = [...comments];
      updated[editIndex] = { ...updated[editIndex], text: newComment.trim() };
      setComments(updated);
      setEditIndex(null);
    } else {
      setComments((prev) => [...prev, { text: newComment.trim(), timestamp: new Date() }]);
    }
    setNewComment("");
  };

  const handleDelete = (index: number) =>
    setComments(comments.filter((_, i) => i !== index));
  const handleEdit = (index: number) => {
    setNewComment(comments[index].text);
    setEditIndex(index);
    setIsCommentOpen(true);
  };

  const timeAgo = (date: Date) => {
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    if (seconds < 60) return "Just now";
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes} minute${minutes > 1 ? "s" : ""} ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hour${hours > 1 ? "s" : ""} ago`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days} day${days > 1 ? "s" : ""} ago`;
    return date.toLocaleDateString();
  };

  // 🔥 Modal content (portaled)
  const modal = (
    <AnimatePresence>
      {isCommentOpen && (
        <motion.div
          className="fixed inset-0 bg-[#000000a3] flex items-center justify-center z-[9999] p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCommentOpen(false)}
        >
          <motion.div
            className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col relative"
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sm:px-6 sm:py-4 p-3 border-b border-gray-200 flex justify-between items-center bg-gradient-to-r from-primary/5 to-secondary/5">
              <h2 className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Comments
              </h2>
              <button
                onClick={() => setIsCommentOpen(false)}
                className="p-2 rounded-full hover:bg-gray-100 transition"
              >
                <FiX className="text-xl text-gray-500 hover:text-red-500" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-hidden flex flex-col md:flex-row">
              {/* Comments List */}
              <div className="flex-1 p-6 overflow-y-auto border-r border-gray-200">
                {comments.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center py-12">
                    <div className="bg-gray-100 p-5 rounded-full mb-4">
                      <FiMessageSquare className="text-4xl text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-700 mb-2">
                      No comments yet
                    </h3>
                    <p className="text-gray-500 max-w-md">
                      Be the first to share your thoughts on this article.
                    </p>
                  </div>
                ) : (
                  <ul className="space-y-4">
                    {comments
                      .slice()
                      .reverse()
                      .map((cmt, i) => {
                        const originalIndex = comments.length - 1 - i;
                        return (
                          <motion.li
                            key={originalIndex}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="p-2 sm:p-4 bg-white rounded-xl shadow-sm border border-gray-100 relative"
                          >
                            <div className="flex items-start gap-3">
                              <div className="bg-gradient-to-r from-primary to-secondary p-2 rounded-full">
                                <FiUser className="text-white text-lg" />
                              </div>
                              <div className="flex-1">
                                <div className="flex justify-between items-start mb-1">
                                  <h4 className="font-semibold text-gray-800 max-sm:text-sm">
                                    Anonymous User
                                  </h4>
                                  <div className="flex items-center gap-2 relative">
                                    <span className="text-xs text-gray-500 truncate">
                                      {timeAgo(cmt.timestamp)}
                                    </span>
                                    <button
                                      onClick={() =>
                                        setMenuOpenIndex(
                                          menuOpenIndex === originalIndex
                                            ? null
                                            : originalIndex
                                        )
                                      }
                                      className="p-1 rounded hover:bg-gray-100 transition"
                                    >
                                      <FiMoreVertical />
                                    </button>
                                    {menuOpenIndex === originalIndex && (
                                      <div className="absolute right-0 top-5 bg-white border border-gray-200 rounded shadow-lg z-10 w-24">
                                        <button
                                          onClick={() => handleEdit(originalIndex)}
                                          className="w-full text-left px-3 py-2 hover:bg-gray-100 transition"
                                        >
                                          Edit
                                        </button>
                                        <button
                                          onClick={() => handleDelete(originalIndex)}
                                          className="w-full text-left px-3 py-2 hover:bg-gray-100 transition text-red-500"
                                        >
                                          Delete
                                        </button>
                                      </div>
                                    )}
                                  </div>
                                </div>
                                <p className="text-gray-700 max-sm:text-xs text-start text-sm break-words whitespace-pre-wrap break-all">
                                  {cmt.text}
                                </p>
                              </div>
                            </div>
                          </motion.li>
                        );
                      })}
                  </ul>
                )}
              </div>

              {/* Comment Form */}
              <div className="md:w-96 p-6 bg-gray-50 flex flex-col">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  Leave a comment
                </h3>
                <form
                  onSubmit={handleCommentSubmit}
                  className="flex-1 flex flex-col"
                >
                  <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Share your thoughts..."
                    className="w-full border border-gray-300 rounded-lg p-4 resize-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
                    rows={5}
                  />
                  <div className="mt-4 flex justify-end">
                    <button
                      type="submit"
                      disabled={!newComment.trim()}
                      className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <FiSend />{" "}
                      {editIndex !== null ? "Update Comment" : "Post Comment"}
                    </button>
                  </div>
                </form>
                <p className="text-xs text-gray-500 mt-4 text-center">
                  Your comment will be publicly visible
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      {/* Buttons */}
      <div className="flex justify-center gap-2 my-5 sm:my-6 relative flex-wrap">
        <button
          onClick={handleLike}
          className={`flex items-center gap-2 px-5 py-2 sm:px-6 sm:py-3 rounded-full text-xs sm:text-base font-semibold text-white shadow-md hover:scale-105 active:scale-95 transition bg-gradient-to-r from-primary to-secondary`}
        >
          <FiHeart
            className={`text-lg sm:text-xl transition ${
              isLiked ? "text-red-500 fill-red-500" : "text-gray-400"
            }`}
          />
          Like {likeCount > 0 && <span>({likeCount})</span>}
        </button>

        <AnimatePresence>
          {heartBursts.map((id) => (
            <motion.div
              key={id}
              initial={{ opacity: 1, y: 0, scale: 0.8 }}
              animate={{ opacity: 0, y: -120, scale: 1.5 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2 }}
              className="absolute bottom-0 flex flex-wrap gap-1"
            >
              {Array.from({ length: 12 }).map((_, i) => (
                <motion.span
                  key={i}
                  className="text-red-500 text-xl"
                  initial={{ x: 0, y: 0 }}
                  animate={{
                    x: Math.random() * 100 - 50,
                    y: Math.random() * -100,
                    opacity: 0,
                  }}
                  transition={{ duration: 2 }}
                >
                  ❤️
                </motion.span>
              ))}
            </motion.div>
          ))}
        </AnimatePresence>

        <button
          onClick={() => setIsCommentOpen(true)}
          className="flex items-center gap-2 px-5 py-2 sm:px-6 sm:py-3 rounded-full text-xs sm:text-base font-semibold text-white bg-gradient-to-r from-pink-500 to-red-500 shadow-md hover:scale-105 active:scale-95 transition"
        >
          <FiMessageSquare
            className={`text-lg sm:text-xl ${
              comments.length > 0 ? "text-white" : ""
            }`}
          />
          Comment
        </button>

        <button
          onClick={handleShare}
          className="flex items-center gap-2 px-3 py-2 sm:px-6 sm:py-3 rounded-full text-xs sm:text-base font-semibold text-white shadow-md hover:scale-105 active:scale-95 transition bg-gradient-to-r from-blue-500 to-primary"
        >
          <FiShare2 className="text-lg sm:text-xl" />
          Share
        </button>
      </div>

      {/* Render Modal via Portal */}
      {mounted && createPortal(modal, document.body)}
    </>
  );
};

export default BlogActions;
