import { useEffect, useState } from "react";

export function usePostTitle() {
  const [post, setPost] = useState({});
  async function getApi() {
    const res = await fetch("https://meowfacts.herokuapp.com/");
    const json = await res.json();

    setPost(json);
  }
  useEffect(() => {
    getApi();
  }, []);
  return post.data;
}
