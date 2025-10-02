
import{dirname} from "path";
import{fileURLToPath} from "url";
import express from "express";
import ejsMate from "ejs-mate";
import methodOverride from "method-override";

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const port = process.env.PORT || 3000;

//view / layout engine
app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", __dirname + "/views");


//middleware
app.use(express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));


//create constant for posts
const posts = [];



//Home page route
app.get("/", (req, res) => {
    res.render("index", { posts, title: "Home"  });
});

//create post 
app.post("/posts", (req, res) => {
    const { title, content, author } = req.body;
    if (!title || !content || !author) {
        return res.redirect("/");
    }   
    const newPost = {
        id: cryptoRandomID(),
        title,
        content,
        author,
        createdAt: new Date()
    };
    posts.unshift(newPost);
    res.redirect("/");
});

//edit form
app.get("/posts/:id/edit", (req, res) => {
    const post = posts.find(p => p.id === req.params.id);
    if (!post) return res.sendStatus(404)
    res.render("edit", { post });
});
    
//update post
app.put("/posts/:id", (req, res) => {
    const post = posts.find(p => p.id === req.params.id);
    if (!post) return res.sendStatus(404);
    const { title, content, author } = req.body;
    post.title = title ?? post.title;
    post.content = content ?? post.content;
    post.author = author ?? post.author;
    res.redirect("/");
});

//delete post
app.delete("/posts/:id", (req, res) => {
    const postIndex = posts.findIndex(p => p.id === req.params.id);
    if (postIndex === -1) return res.sendStatus(404);
    posts.splice(postIndex, 1);
    res.redirect("/");
});

// Function to generate a random ID
function cryptoRandomID() {
    if (typeof globalThis.crypto?.randomUUID === "function") {
        return globalThis.crypto.randomUUID();
    }
    return Math.random().toString(36).substring(2, 10) + Date.now().toString(36);
}


//Start the server
app. listen(port, () => {
    console.log(`Server is running on port ${port}.`);
});
