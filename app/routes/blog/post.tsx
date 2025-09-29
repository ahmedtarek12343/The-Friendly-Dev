import React from "react";
import ReactMarkdown from "react-markdown";
import type { Route } from "./+types/post";
import type { PostMeta } from "~/types";
import { Link } from "react-router";

export async function loader({ request, params }: Route.LoaderArgs) {
  const { slug } = params;
  const url = new URL("/posts-meta.json", request.url);
  const res = await fetch(url.href);
  if (!res.ok) throw new Error("Failed to fetch data");

  const index = await res.json();

  const postMeta = index.find((post: PostMeta) => post.slug === slug);
  if (!postMeta) throw new Response("Post not found", { status: 404 });

  //Dynamically import raw markdown
  const markdown = await import(`../../posts/${postMeta.slug}.md?raw`);
  return {
    postMeta,
    markdown: markdown.default,
  };
}

type BlogPostDetailsProps = {
  loaderData: {
    postMeta: PostMeta;
    markdown: string;
  };
};

const BlogPostDetails = ({ loaderData }: BlogPostDetailsProps) => {
  const { postMeta, markdown } = loaderData;
  return (
    <div className="prose prose-invert max-w-3xl mx-auto px-6 py-12 bg-gray-900">
      <h1 className="text-3xl font-bold text-blue-400 mb-2 text-center">
        {postMeta.title}
      </h1>
      <p className="text-sm text-gray-400 mb-6">
        {new Date(postMeta.date).toDateString()}
      </p>
      <div className="max-w-none mb-12">
        <ReactMarkdown>{markdown}</ReactMarkdown>
      </div>
      <Link
        to="/blog"
        className="inline-block no-underline capitalize bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300"
      >
        back to blogs &rarr;
      </Link>
    </div>
  );
};

export default BlogPostDetails;
