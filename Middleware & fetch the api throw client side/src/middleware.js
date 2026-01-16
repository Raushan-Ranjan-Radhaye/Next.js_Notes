import { NextResponse } from 'next/server'

// export function middleware(request) {
//   // Add your middleware logic here
//   if(request.nextUrl.pathname)
//   return NextResponse.redirect(new URL('/login', request.url))
// }
// iska se ham ham koi bhi page ko acces karenge ye login wala ke pass le jayega


export function middleware(request) {
  // return NextResponse.redirect(new URL('/login', request.url))
}


export const config = {
  matcher: ["/about/:path*", "/studentlist"]
}
// ham ye dodno route ko acess karenge to wo isko login wlala route par le ke chala jayega








//ham yaha par middleware ka bana rahi hai to usme hamko file ka name alwys middleware rak na hai
