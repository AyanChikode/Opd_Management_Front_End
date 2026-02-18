import { Link } from "react-router-dom";
import "./Login.css";

function Login() {
  return (
    <>
      <section className="vh-100">
        <div className="container-fluid">
          <div className="row">
            <div className="col-sm-6 text-black">
              <div className="px-5 ms-xl-4">
               <h1 className="main-heading d-flex align-items-center px-5 mt-5">
                      Efficient OPD, Better Healthcare
               </h1>

              </div>

              <div className="d-flex align-items-center px-5 mt-5">
                <form className="">
              <div class="row gy-2 overflow-hidden shadow-lg py-3 pt-5 px-5">
                <div class="col-12">
                  <div class=" mb-3">
                    <label for="email" class="form-label text-dark">Email</label>
                    <input type="email" class="form-control form-control-md" name="email" id="email" required/>
                  </div>
                </div>
                <div class="col-12">
                  <div class="mb-3">
                    <label for="text" class="form-label">Password</label>
                    <input type="password" class="form-control form-control-md" name="password" id="password"  required/>
                  </div>
                </div>
                <div class="col-12">
                  <div class="d-flex gap-2 justify-content-between">
                    
                    <a href="#!" class="link-primary text-decoration-none text-center w-100">Forgot password?</a>
                  </div>
                </div>
                <div class="col-12">
                  <div class="d-grid my-3 text-center w-100">
                    <Link to={"/dashboard"}>
                    <button class="btn btn-primary w-25 mx-auto" type="submit">Log in</button>
                    </Link>
                  </div>
                </div>
                <div class="col-12">
                  <p class="m-0 text-secondary text-center">Don't have an account? </p>
                  <Link to={"/register"}>
                  <p>Sign up</p>
                  </Link>
                  
                </div>
              </div>
            </form>
              </div>
            </div>

            <div className="col-sm-6 px-0 d-none d-sm-block">
              <img
                src="/doctor_img1.png"
                alt="Login"
                className="w-100 vh-100"
                style={{ objectFit: "cover", objectPosition: "left" }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Login;
