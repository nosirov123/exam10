import React from 'react'
import Card from './Card'

const App = () => {
  const mahsulotlar = [
    {
      nomi: "Sovun",
      narxi: 10000
    },
    {
      nomi: "Shampun",
      narxi: 30000
    },
    {
      nomi: "Soda",
      narxi: 1000
    },
    {
      nomi: "Spirt",
      narxi: 4500
    },
    {
      nomi: "Suv",
      narxi: 10000
    },
    {
      nomi: "Kley",
      narxi: 7000
    },
    {
      nomi: "Qaychi",
      narxi: 8000
    },

  ]
  return (
    <div style={{ display: "flex", justifyContent: "space-around", flexWrap: "wrap", marginTop: "30px", gap: '30px' }}>
      {mahsulotlar.map(item => <Card title={item.nomi} price={item.narxi} />)}

    </div>

  )
}

export default App
