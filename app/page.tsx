import Image from "next/image";
import BlogCard from '../components/BlogCard'
import styles from './styles.module.css'

async function getPosts() {
  const response = await fetch('https://dummyjson.com/posts?limit=10')
  return response.json();
}
export default async function Home() {
  const { posts }: any = await getPosts(); // 👈 Burada any kullandık

  return (
    <div className={styles.blogsContainer}>
      {posts.map((post: any) => (
        <BlogCard key={post.id} {...post} />
      ))}
    </div>
  );
}
