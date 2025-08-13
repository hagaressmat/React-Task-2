import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import defaultImg from "../assets/default-profile.png";

export default function Home() {
  let [posts, setPosts] = useState([]);

  useEffect(() => {
    getAllPosts();
  }, []);

  async function getAllPosts() {
    let { data } = await axios.get(
      "https://linked-posts.routemisr.com/posts?limit=50",
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
    if (data.message == "success") {
      setPosts(data.posts);
    }
  }
  return (
    <div className="w-3/4 mx-auto">
      {posts.map((post) => {
        let {
          _id,
          body,
          image,
          user: { name, photo },
          createdAt,
          comments,
        } = post;

        return (
          <div key={_id} className="item rounded-3xl bg-gray-100 my-5 p-5">
            <div className="itemBody">
              <div className="item-avatar mb-4">
                <div className="flex  items-center gap-4">
                  <img className="w-10 h-10 rounded-full" src={photo} />
                  <div className="font-medium dark:text-white">
                    <div>{name}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {new Date(createdAt).toLocaleDateString()}
                      {new Date(createdAt).toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-zinc-600 my-3">{body}</p>
              <img src={image} className="w-full rounded-2xl" />
            </div>

            <div className="itemFooter mt-5">
              <div className="flex justify-between">
                <div className="flex">
                  <i className="fa-solid fa-message me-2"></i>
                  <h2>{comments.length} comments</h2>
                </div>
                <Link className="text-blue-500"> see Post Details</Link>
              </div>
            </div>

            <div className="bg-gray-300 rounded-xl my-5 p-3">
              <div className="item-avatar ">
                <div className="flex  items-center gap-4">
                  <img
                    className="w-10 h-10 rounded-full"
                    src={
                      !comments[
                        comments.length - 1
                      ].commentCreator.photo.endsWith("undefined")
                        ? comments[comments.length - 1].commentCreator.photo
                        : defaultImg
                    }
                  />
                  <div className="font-medium dark:text-white">
                    <div>
                      {comments[comments.length - 1].commentCreator.name}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {new Date(
                        comments[comments.length - 1].createdAt
                      ).toLocaleDateString()}
                      {new Date(
                        comments[comments.length - 1].createdAt
                      ).toLocaleTimeString()}
                    </div>
                  </div>
                </div>
                <h3>{comments[comments.length - 1].content}</h3>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
