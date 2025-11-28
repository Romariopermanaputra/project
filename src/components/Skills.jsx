import React from 'react'
import data from '../data/dataMahasiswa.json'

export default function Skills(){
  return (
    <section id="skills" className="card">
      <h2>Skills</h2>
      <ul className="skills-list">
        {data.skills.map((s,i)=> <li key={i}>{s}</li>)}
      </ul>
    </section>
  )
}
