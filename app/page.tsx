
"use client";

import { supabase } from "@/lib/supabase";
import { useState, useEffect } from "react";

export default function Home() {
  const [posts, setPosts] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // 📌 Fetch posts
  useEffect(() => {
    fetchPosts();
  }, []);

  async function fetchPosts() {
    const { data } = await supabase
      .from("posts")
      .select("*")
      .order("created_at", { ascending: false });

    if (data) setPosts(data);
  }

  // ➕ Add post
  async function addPost() {
    if (!title.trim() || !content.trim()) {
      alert("Please fill all fields");
      return;
    }

    const summary = content.slice(0, 100) + "...";

    await supabase.from("posts").insert([
      { title, content, summary },
    ]);

    setTitle("");
    setContent("");
    fetchPosts();
  }

  // ❌ Delete post
  async function deletePost(id: string) {
    await supabase.from("posts").delete().eq("id", id);
    fetchPosts();
  }

  return (
    <main
      style={{
        padding: "30px",
        fontFamily: "sans-serif",
        background: "black",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <h1 style={{ marginBottom: "20px" }}>Blog App 🚀</h1>

      {/* 🔹 Input Section */}
      <div style={{ marginBottom: "30px" }}>
        <input
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            marginRight: "10px",
            padding: "8px",
            borderRadius: "5px",
          }}
        />

        <input
          placeholder="Enter content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          style={{
            marginRight: "10px",
            padding: "8px",
            borderRadius: "5px",
          }}
        />

        <button
          onClick={addPost}
          style={{
            padding: "8px 12px",
            background: "green",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Add Post 🚀
        </button>
      </div>

      {/* 🔹 Posts */}
      {posts.map((post) => (
        <div
          key={post.id}
          style={{
            background: "#111",
            padding: "15px",
            marginBottom: "20px",
            borderRadius: "10px",
            maxWidth: "500px",
          }}
        >
          <h3>{post.title}</h3>
          <p>{post.content}</p>
          <p style={{ color: "gray" }}>Summary: {post.summary}</p>

          <button
            onClick={() => deletePost(post.id)}
            style={{
              background: "red",
              color: "white",
              padding: "6px 10px",
              border: "none",
              borderRadius: "5px",
              marginTop: "10px",
            }}
          >
            Delete ❌
          </button>
        </div>
      ))}
    </main>
  );
}