
import React from 'react'
import {PieChart, Pie, Cell, ResponsiveContainer} from 'recharts'

export default function StatsPanel({stats}){
  const data = [
    {name:'Pending', value: stats.pending},
    {name:'Resolved', value: stats.resolved}
  ]
  const COLORS = ['#FFBB28', '#00C49F']
  return (
    <div className="stats-panel">
      <div className="kpis">
        <div className="kpi"><h3>{stats.total}</h3><p>Total (loaded)</p></div>
        <div className="kpi"><h3>{stats.pending}</h3><p>Pending</p></div>
        <div className="kpi"><h3>{stats.resolved}</h3><p>Resolved</p></div>
      </div>
      <div style={{width:'100%', height:200}}>
        <ResponsiveContainer>
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" innerRadius={40} outerRadius={80}>
              {data.map((entry, index)=>(<Cell key={`c-${index}`} fill={COLORS[index % COLORS.length]} />))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
