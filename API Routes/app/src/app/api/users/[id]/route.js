import {user} from '@/app/util/db'
import { NextResponse } from 'next/server';
export async function GET(request, content) {
    const data = user;

    const userData = user.find((item)=>item.id == content.params.id)
    console.log(userData);

    return NextResponse.json(userData ? {result: userData, success: true} : {result: "No Data Found", success: false}, {status: 200});
}


// route.js kar ke hamko file ka name dena hai hamko thabi route kaam karega
