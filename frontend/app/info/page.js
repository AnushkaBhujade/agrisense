export default function Info() {
  return (
    <div className="container animate-fade-in">
      <h1 style={{textAlign: 'center', marginBottom: '3rem'}}>Project Info</h1>
      
      <div className="grid">
        <div className="card">
          <h2>Guide Details</h2>
          <div style={{marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '1rem'}}>
            <div style={{width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(45deg, var(--primary-color), var(--secondary-color))'}}></div>
            <div>
              <h3>Dr. Guide Name</h3>
              <p style={{opacity: 0.8}}>Professor, Dept. of Computer Science</p>
            </div>
          </div>
        </div>
        
        <div className="card delay-100">
          <h2>Student Details</h2>
          <div style={{marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '1rem'}}>
            {/* Avatar placeholder */}
            <div style={{width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'var(--border-color)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '2rem'}}>🎓</div>
            <div>
              <h3>Student Name</h3>
              <p style={{opacity: 0.8}}>College: ABC Institute of Technology</p>
              <p style={{opacity: 0.8}}>Roll No: 12345678</p>
              <p style={{opacity: 0.8}}>Dept: Computer Science</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
