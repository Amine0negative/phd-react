import React, { useState } from 'react';
export default function JuryManagement() {
  const [juryMembers, setJuryMembers] = useState([
    {id: 1, name: 'Dr. John Smith', role: 'President', affiliation: 'MIT'},
    {id: 2, name: 'Dr. Jane Doe', role: 'Examiner', affiliation: 'Stanford'}
  ]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({name: '', role: 'Examiner', affiliation: '', email: ''});
  
  const handleAdd = (e) => {
    e.preventDefault();
    setJuryMembers([...juryMembers, {...formData, id: Date.now()}]);
    setFormData({name: '', role: 'Examiner', affiliation: '', email: ''});
    setShowForm(false);
  };
  
  return (
    <div>
      <div className="navbar"><h1>PhD Tracking Portal</h1><nav><a href="/student/dashboard">Dashboard</a></nav></div>
      <div className="container">
        <h2>Jury Management</h2>
        <div className="card">
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>{showForm ? 'Cancel' : 'Propose Jury Member'}</button>
          {showForm && (
            <form onSubmit={handleAdd} style={{marginTop: '1rem'}}>
              <div className="form-group"><label>Name *</label><input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required /></div>
              <div className="form-group"><label>Role *</label><select value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})}><option value="President">President</option><option value="Examiner">Examiner</option><option value="Supervisor">Supervisor</option></select></div>
              <div className="form-group"><label>Affiliation *</label><input type="text" value={formData.affiliation} onChange={(e) => setFormData({...formData, affiliation: e.target.value})} required /></div>
              <div className="form-group"><label>Email *</label><input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required /></div>
              <button type="submit" className="btn btn-success">Add Jury Member</button>
            </form>
          )}
        </div>
        <div className="card">
          <h3>Proposed Jury ({juryMembers.length})</h3>
          <table className="table">
            <thead><tr><th>Name</th><th>Role</th><th>Affiliation</th></tr></thead>
            <tbody>
              {juryMembers.map(j => (
                <tr key={j.id}><td>{j.name}</td><td><span className="badge badge-submitted">{j.role}</span></td><td>{j.affiliation}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}