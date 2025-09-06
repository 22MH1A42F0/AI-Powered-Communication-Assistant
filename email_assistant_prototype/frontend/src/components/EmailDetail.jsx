
import React, { useState, useEffect } from 'react'
import axios from 'axios'
const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000'

export default function EmailDetail({email, refresh}){
  const [draft, setDraft] = useState('')

  useEffect(()=>{
    setDraft(email?.draft || '')
  },[email])

  if(!email) return <div className="no-selection">Select an email to view details</div>

  async function sendDraft(){
    try{
      await axios.post(`${API_BASE}/emails/${email.id}/send`)
      alert('Marked as sent (simulated)')
      refresh()
    }catch(err){ console.error(err); alert('Failed to send') }
  }

  return (
    <div className="email-detail">
      <h3>From: {email.sender}</h3>
      <p><strong>Subject:</strong> {email.subject}</p>
      <p><strong>Received:</strong> {email.received_at ? new Date(email.received_at).toLocaleString() : ''}</p>
      <div className="body"><pre>{email.body}</pre></div>
      <div className="extracted">
        <h4>Extracted</h4>
        <pre>{JSON.stringify(email.extracted, null, 2)}</pre>
      </div>
      <div className="draft">
        <h4>AI Draft Reply</h4>
        <textarea value={draft} onChange={(e)=>setDraft(e.target.value)} rows={8}></textarea>
        <div className="actions">
          <button onClick={sendDraft}>Send (Simulate)</button>
        </div>
      </div>
    </div>
  )
}
