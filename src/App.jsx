import './App.css'
import Card from "./components/Card"

function App() {

  return (
    <>
    <div className='container'>
      <h1>Aniya</h1>
      <p>Fullstack developer and a dancer</p>
      <div className='cards'>
        <Card image="https://tse2.mm.bing.net/th/id/OIP.PtRwHX-XhuoMfTxlIVDjEwHaEK?pid=Api&P=0&h=180" title="Web development" description="Building responsive websites and applications using react,javascript,css"/>
        <Card image="https://tse3.mm.bing.net/th/id/OIP.nwCbITN6Xx9hIYDNFf3XEwHaEo?pid=Api&P=0&h=180" title="Dancing" description="State level dancer"/>
        <Card image="https://tse1.mm.bing.net/th/id/OIP.YEjjYNtmRsw964mGuQ4sDAHaFj?pid=Api&P=0&h=180" title="Reading" description="I love to read comic books"/>
      </div>
      </div>
    </>
  )
}

export default App
