import React from "react";
import type { PostMeta } from "~/types";
import { Link } from "react-router";
import PostCard from "./PostCard";

type Props = {
  posts: PostMeta[];
  limit: number;
};

const LatestPosts = ({ posts, limit = 3 }: Props) => {
  return (
    <section
      className="max-w-6xl mx-auto px-6 py-12"
      data-aos="fade-up"
      data-aos-delay="500"
    >
      <h2 className="text-2xl font-bold mb-6 text-white">Latest Posts</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.slice(0, limit).map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
};

export default LatestPosts;
