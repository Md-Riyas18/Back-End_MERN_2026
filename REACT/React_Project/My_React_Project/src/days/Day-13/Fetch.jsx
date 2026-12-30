import React, { useEffect, useState } from 'react'

const Fetch = () => {

    const [datas, setDatas] = useState([])
    const a = async () => {
        try{
        const value = await fetch("https://dummyjson.com/products")
        const change = await value.json()
        setDatas(change.product)
        } catch (error) {
            
        }
        useEffect(() => {
            a()
        },[])
    }
  return (
      <>
      
          <div>
              {datas.length == 0 ? <p>No Datas</p> : datas.map((e, i) => (
                  <div key={e.id}>
                      <h2>{e.title}</h2>
                      <h2>{ e.product}</h2>
                  </div>
              ))}
      </div>
      
      </>
  )
}

export default Fetch