import React from 'react';
export default function Prerequisites() {
  const prereqs = {publications: 3, conferences: 2, training: 120, publicationsReq: 3, conferencesReq: 2, trainingReq: 100};
  const allMet = prereqs.publications >= prereqs.publicationsReq && prereqs.conferences >= prereqs.conferencesReq && prereqs.training >= prereqs.trainingReq;
  
  return (
    <div>
      <div className="navbar"><h1>PhD Tracking Portal</h1><nav><a href="/student/dashboard">Dashboard</a></nav></div>
      <div className="container">
        <h2>Defense Prerequisites Check</h2>
        <div className={`alert alert-${allMet ? 'success' : 'warning'}`}>
          <strong>{allMet ? 'All prerequisites met! You can request defense.' : 'Some prerequisites not met yet.'}</strong>
        </div>
        <div className="grid">
          <div className="stat-card" style={{borderLeftColor: prereqs.publications >= prereqs.publicationsReq ? '#10b981' : '#ef4444'}}>
            <h3>Publications</h3>
            <div className="number">{prereqs.publications}/{prereqs.publicationsReq}</div>
            <div style={{marginTop: '0.5rem'}}><span className={`badge badge-${prereqs.publications >= prereqs.publicationsReq ? 'approved' : 'rejected'}`}>{prereqs.publications >= prereqs.publicationsReq ? 'Met' : 'Not Met'}</span></div>
          </div>
          <div className="stat-card" style={{borderLeftColor: prereqs.conferences >= prereqs.conferencesReq ? '#10b981' : '#ef4444'}}>
            <h3>Conferences</h3>
            <div className="number">{prereqs.conferences}/{prereqs.conferencesReq}</div>
            <div style={{marginTop: '0.5rem'}}><span className={`badge badge-${prereqs.conferences >= prereqs.conferencesReq ? 'approved' : 'rejected'}`}>{prereqs.conferences >= prereqs.conferencesReq ? 'Met' : 'Not Met'}</span></div>
          </div>
          <div className="stat-card" style={{borderLeftColor: prereqs.training >= prereqs.trainingReq ? '#10b981' : '#ef4444'}}>
            <h3>Training Hours</h3>
            <div className="number">{prereqs.training}/{prereqs.trainingReq}</div>
            <div style={{marginTop: '0.5rem'}}><span className={`badge badge-${prereqs.training >= prereqs.trainingReq ? 'approved' : 'rejected'}`}>{prereqs.training >= prereqs.trainingReq ? 'Met' : 'Not Met'}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}