import React from 'react'
import Card from './components/card.jsx'
const App = () => {
  return (
    <div className='parent'>
      
      <Card user='Ajay' age={22} img='https://tse2.mm.bing.net/th/id/OIP.MupLVt4K1FqNCPXcVVHjyQHaHa?pid=Api&P=0&h=220'/>
      <Card user='Khanal' age={21} img='https://tse2.mm.bing.net/th/id/OIP.IqUi5s_YvK8lR4Vz6nUCAgHaHa?pid=Api&P=0&h=220' />
      <Card user='Aaditya' age={24} img='https://tse3.mm.bing.net/th/id/OIP.6b1FPlGYyD_JxB20if-ZUAHaEc?pid=Api&P=0&h=220' />

    </div>
  )
}

export default App
