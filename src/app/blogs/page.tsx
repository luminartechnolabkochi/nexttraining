import { promises } from 'dns';
import Link from 'next/link';
import React from 'react'


async function getPosts() {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");

return res.json();
}

async function blogs() {
    
    const posts = await getPosts();

    return (
        <div style={{ "display": "grid", "gridTemplateColumns": "repeat(3,1fr)", "gap": "20px", "padding": "20px", "border": "1px solid yellow" }}>

            {
                posts.map((post: any) => (
                    <div key={post.id} style={{ "border": "1px solid black", "padding": "10px" }}>
                       <h1>Id:{post.id}</h1>
                        <h2 style={{"textAlign":"center","fontWeight":"bold"}}>{post.title}</h2>
                        <p>{post.body}</p>
                        <p>
                            <Link href={`/blogs/${post.id}`} style={{ "color": "blue", "textDecoration": "underline" }}>Read More</Link>
                        </p>
                    </div>
                ))
            }   
        </div>
    )
}

export default blogs
