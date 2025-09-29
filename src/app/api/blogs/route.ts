import { NextResponse } from "next/server"

export const blogs = [
    {
        id : 1,

    }
]


export async function GET() {
  return Response.json(blogs)
}


export const POST = async(request : Request)=>{
    const blog = await request.json()

    const newBlog = {
        ...blog,
        id : blogs.length + 1 
    }
    blogs.push(newBlog)

    return new NextResponse(JSON.stringify(newBlog),{
        status : 201,
        headers :{
            "Content-Types" : "application/json"
        }
    })
}