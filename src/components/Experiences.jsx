import React from 'react'
import data from '../data/dataMahasiswa.json'

export default function Experiences(){
  return (
    <section id="experiences" className="card">
      <h2>Experiences</h2>
      <div className="experiences">
        {data.experiences.map((exp, i) => (
          <article key={i} className="experience">
            <h3>{exp.posisi} — {exp.instansi}</h3>
            <p><em>{exp.tahun}</em></p>
            <p>{exp.deskripsi}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
