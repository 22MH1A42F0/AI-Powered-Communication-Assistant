
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import EmailList from './components/EmailList'
import EmailDetail from './components/EmailDetail'
import StatsPanel from './components/StatsPanel'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000'

export default function App(){
  const [emails, setEmails] = useState([])
  const [selected, setSelected] = useState(null)
  const [stats, setStats] = useState({total:0, pending:0, resolved:0})

  async function loadEmails(){
    try{
      const res = await axios.get(API_BASE + '/emails')
      setEmails(res.data)
    }catch(err){
      console.error('Failed to fetch emails', err)
    }
  }

  useEffect(()=>{ loadEmails() }, [])

  useEffect(()=>{
    setStats({
      total: emails.length,
      pending: emails.filter(e=>e.status!=='sent').length,
      resolved: emails.filter(e=>e.status==='sent').length
    })
  }, [emails])

  return (
    <div className="app">
      <header className="header"><h1>AI Email Assistant Dashboard</h1></header>
      <div className="container">
        <aside className="sidebar">
          <StatsPanel stats={stats} />
        </aside>
        <main className="main">
          <EmailList emails={emails} onSelect={setSelected} refresh={loadEmails} />
        </main>
        <section className="detail">
          <EmailDetail email={selected} refresh={loadEmails} />
        </section>
      </div>
    </div>
  )
}
