
/**
 * Post Routes
 */

const express = require("express");
const router = express.Router();
const Post = require("../models/Post");

// GET all posts
// Endpoint: /getPosts
router.get("/getPosts", async (req, res) => {
  try {
    const posts = await Post.find();
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ADD a post
// Endpoint: /addPosts
router.post("/addPosts", async (req, res) => {
  const { title, content } = req.body;

  const newPost = new Post({
    title,
    content,
  });

  try {
    const savedPost = await newPost.save();
    res.status(201).json(savedPost);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE a post by ID
// Endpoint: /delPosts
router.delete("/delPosts", async (req, res) => {
  const { id } = req.body;

  try {
    const deletedPost = await Post.findByIdAndDelete(id);
    res.json({ message: "Post deleted", deletedPost });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// UPDATE a post by ID
// Endpoint: /post/:id
router.patch("/post/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const updatedPost = await Post.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );
    res.json(updatedPost);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
