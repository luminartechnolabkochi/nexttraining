import React from 'react'


export async function generateStaticParams() {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");  
    
    const posts = await res.json();

    return posts.map((post: any) => ({
        id: post.id.toString(),
    }));    
}




async function getBlogDetail(id:any){

    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    return response.json();
}

async function page({params}:any) {

    const id =params.id; 
    
    console.log(params,"dfghjkl");
    
    
    const blog:any =await getBlogDetail(id);

  return (
    <div>

        <h1>{blog?.id}</h1>
        <h1>{blog?.body}</h1>
      
    </div>
  )
}

export default page
