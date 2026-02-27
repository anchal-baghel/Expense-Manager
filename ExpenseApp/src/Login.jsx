import 'bootstrap/dist/css/bootstrap.min.css';



export default function Login(){
    return(
        <>
         <div className="d-flex justify-content-center align-items-center vh-100 bg-warning">
      <div className="card p-4 shadow" style={{ maxWidth: "400px", width: "100%" }}>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
  <img  height={200} width={200} alt="logo" />
</div>
        <h3 className="text-center mb-4">Login</h3>
        <div className="mb-3">
          <label className="form-label">Mobile Number</label>
          <input
            type="number"
            className="form-control"
           
            placeholder="Enter mobile number"
          />
        </div>
        <button className="btn btn-primary w-100"  >
          Login
        </button>

        <a href='#'>New User? Signup</a>
      </div>
    </div>
        


        </>
    )
}