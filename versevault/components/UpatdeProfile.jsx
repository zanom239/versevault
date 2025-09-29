'use client'
import React, { useState } from "react"; 
import { doc, updateDoc } from 'firebase/firestore';


const UpdateProfile = () => {
    const userName = session?.user?.name
    const uId = session?.user?.id 
    const [name, setName] = useState(userName)

    const

    return (
        <main className="md:w-3xl mx-auto">
            <form action="" className=''>
                <input type="text" className="border broder-gray-200 p-2 rounded-md w-full shadow-md outline-none" value={name} onChange={(e)=> setName(e.target.value)}/>

                <button className="bg-purple-600 text-white rounded-md p-2 mt-3 mx-auto ">Update Profile</button>
            </form>
        </main>
    )
}

export default UpdateProfile