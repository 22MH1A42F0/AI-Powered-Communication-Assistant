
import React from 'react'

export default function EmailList({emails, onSelect, refresh}){
  return (
    <div className="email-list">
      <div className="list-header">
        <h2>Inbox</h2>
        <button onClick={refresh}>Refresh</button>
      </div>
      <table>
        <thead>
          <tr><th>Sender</th><th>Subject</th><th>Received</th><th>Priority</th><th>Sentiment</th></tr>
        </thead>
        <tbody>
          {emails.map(e=>(
            <tr key={e.id} onClick={()=>onSelect(e)} className={e.priority?.toLowerCase()==='urgent' ? 'urgent' : ''}>
              <td>{e.sender}</td>
              <td>{e.subject}</td>
              <td>{e.received_at ? new Date(e.received_at).toLocaleString() : ''}</td>
              <td>{e.priority}</td>
              <td>{e.sentiment}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
