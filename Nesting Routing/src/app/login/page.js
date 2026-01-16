'use client'
import Link from "next/link"
import {useRouter} from "next/navigation"
const Login = () =>{
    const router = useRouter()
    const navigate = () =>{
    
        router.push('/login/loginstudent')
    }
    return(
        <div>
            <h1>login</h1>
            <Link href="/">Go to Home</Link>
            <br></br>
            <Link href='/login/loginstudent'>loginstudent page</Link>
            <button onClick = {()=>router.push('/login/loginstudent')}>Go to student login page</button>
            <br></br>
            <button onClick = {()=>router.push('/login/loginteacher')}>Go to Teacher login page</button>
            {/* ye mera nesting route hai */}
        </div>
    )

}
export default Login
// yaha par ham file baesd rounting kar te hai 

//folder usi name se banana hai whai route hoga
// file always page.js se hoga




//  ye mera parent file ka route hai 
// ham agar layout.js ke naam se file ko banayge to wo useme ka chilren wala file me wo route sab me commaon hoga