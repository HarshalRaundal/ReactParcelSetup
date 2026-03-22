import React from "react";
import ReactDOM from "react-dom/client";
console.log("Hello, World!");
const root = document.getElementById("root");

const myReactElement = React.createElement(
  "h1",
  { className: "my-element" },
  "This is my element",
); // type, props, children

console.log(myReactElement);

/*
{
    "$$typeof":"Symbol(react.trasitional.element)"
    "type": "h1",
    "key": null,
    "props": {
        "className": "my-element",
        "children": "This is my element"
    },
    "_owner": null,
    "_store": {validated: 0}
}
*/

const postCardComponent = (user) => {
  return React.createElement(
    "div",
    { className: "post-card", key: user.id },

    // post-header
    React.createElement(
      "div",
      { className: "post-header" },

      React.createElement("span", { className: "app-icon" }),

      React.createElement(
        "button",
        { className: "save-post", type: "button" },
        "save",
      ),
    ),

    // post-user
    React.createElement("div", { className: "post-user" }, user.email),

    // post-title
    React.createElement("div", { className: "post-title" }, user.name),

    // post-description
    React.createElement("div", { className: "post-description" }, user.body),
  );
};

const fetchUsersComments = async () => {
  const userData = [];

  await fetch("https://jsonplaceholder.typicode.com/comments")
    .then((res) => res.json())
    .then((data) => data.map((user) => userData.push(postCardComponent(user))))
    .then(() => userData);

  return userData;
};

fetchUsersComments()
  .then((res) => {
    console.log(res);
    const postCardComponentContainer = React.createElement(
      "div",
      { className: "posts-container" },
      res,
    );

    ReactDOM.createRoot(root).render(postCardComponentContainer);
  })
  .catch((err) => {
    const postCardComponentContainer = React.createElement(
      "h1",
      { className: "error-msg" },
      "Error rendering page",
    );

    // ReactDOM.createRoot(root).render(myReactElement);
    ReactDOM.createRoot(root).render(postCardComponentContainer);
  });
