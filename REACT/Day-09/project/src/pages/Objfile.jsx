
import React, { useState } from 'react'

const Objfile = () => {

    const [objdatas, setObjDatas] = useState({
        username: "",
        userage: "",
        useremail: ""
    })

    const [arr, setArr] = useState([])

    const [edit,setEdit]=useState(null)

    const HandleType = (e) => {
        setObjDatas({
            ...objdatas,
            [e.target.name]: e.target.value
        })
    }


    const Handledatas = (e) => {
        e.preventDefault()

        setArr((p) => [...p, objdatas])
        console.log();
        

        setObjDatas({
            username: "",
            userage: "",
            useremail: ""
        })

       
    }

     const HandleEdit = (e,i) => {
        
        setObjDatas(e)
        setEdit(i)
    }


     const HandleUpdate = () => {
         setArr((p) => [...p].map((e, i) => i == edit ? objdatas : e))
            setObjDatas({
            username: "",
            userage: "",
            useremail: ""
            })
         
        setEdit(null)
        

    }
    
    const HandleDelete = (index) => {
        
        setArr((p) => [...p].filter((e,i) => i !== index))
        setObjDatas({
            username: "",
            userage: "",
            useremail: ""
            })
         
        setEdit(null)
    }

    return (
        <>
            <form onSubmit={Handledatas}>

                <input
                    type="text"
                    name="username"
                    placeholder="Enter Name"
                    onChange={HandleType}
                    value={objdatas.username}
                />

                <input
                    type="number"
                    name="userage"
                    placeholder="Enter Age"
                    onChange={HandleType}
                    value={objdatas.userage}
                />

                <input
                    type="email"
                    name="useremail"
                    placeholder="Enter Email"
                    onChange={HandleType}
                    value={objdatas.useremail}
                />

                {edit==null?<input type="submit" value="Submit" />:<button onClick={HandleUpdate}>Update</button>}

            </form>

            <div>
                {arr.map((e, i) => (
                    <div key={i}>
                        <h2>{e.username}</h2>
                        <h2>{e.userage}</h2>
                        <h2>{e.useremail}</h2>

                        <button onClick={() => HandleEdit(e, i)}>Edit</button>
                        <button onClick={()=>HandleDelete(i)}>Delete</button>
                    </div>
                ))}
            </div>
        </>
    )
}

export default Objfile
