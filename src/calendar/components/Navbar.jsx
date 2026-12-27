import { useAuthStore } from "../../auth/hooks/useAuthStore"

export default function Navbar() {

    const { startLogout, user } = useAuthStore()

    console.log("user: ", user);

    return (
        <div>

            <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
                <div className="container">
                    <a className="navbar-brand fw-bold" href="#">
                        {user.name}
                    </a>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarContent"
                        aria-controls="navbarContent"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>



                    <div className="collapse navbar-collapse" id="navbarContent">

                        <ul className="navbar-nav ms-auto mb-2 mb-lg-0">

                            {/* <li className="nav-item">
                                <a className="nav-link active" href="#">Inicio</a>
                            </li>

                            <li className="nav-item">
                                <a className="nav-link" href="#">Productos</a>
                            </li>

                            <li className="nav-item">
                                <a className="nav-link" href="#">Servicios</a>
                            </li>

                            <li className="nav-item">
                                <a className="nav-link" href="#">Nosotros</a>
                            </li>

                            <li className="nav-item">
                                <a className="nav-link" href="#">Contacto</a>
                            </li> */}

                        </ul>


                        <div className="d-flex ms-lg-3">
                            <button
                                onClick={startLogout}
                                href="#" className="btn btn-danger">
                                Salir
                            </button>
                        </div>

                    </div>
                </div>
            </nav>




        </div>
    )
}
