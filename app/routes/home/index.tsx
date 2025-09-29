import type { Route } from "./+types/index";
import FeaturedProjects from "~/components/FeaturedProjects";
import AboutPreview from "~/components/AboutPreview";
import type { Project } from "~/types";
import type { PostMeta } from "~/types";
import LatestPosts from "~/components/LatestPosts";
import projectsData from "../../../public/projects.json";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "The Friendly Dev | Welcome" },
    { name: "description", content: "custom website development" },
  ];
}

export async function loader({
  request,
}: Route.LoaderArgs): Promise<{ posts: PostMeta[] }> {
  const url = new URL(request.url);

  const postsRes = await fetch(new URL("/posts-meta.json", url));

  if (!postsRes.ok) throw new Error("Failed to fetch data");
  const posts = await postsRes.json();

  return { posts };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { posts } = loaderData;
  const projects: Project[] = projectsData.projects;

  return (
    <>
      <FeaturedProjects projects={projects} count={4} />
      <AboutPreview />
      <LatestPosts posts={posts} limit={3} />
    </>
  );
}
