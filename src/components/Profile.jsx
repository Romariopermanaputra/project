import React from 'react'
import data from '../data/dataMahasiswa.json'

export default function Profile(){
  return (
    <section id="profile" className="card">
      <div className="profile-grid">
        <img src={data.foto} alt="Foto Profil" className="profile-photo" />
        <div>
          <h2>{data.nama}</h2>
          <p><strong>NIM:</strong> {data.nim}</p>
          <p>{data.deskripsi}</p>
        </div>
      </div>
    </section>
  )
}
