import './App.css'
import deliveryIcon from './assets/delivery.png'
import localIcon from './assets/local.png'
import timeIcon from './assets/time.png'
import editIcon from './assets/edit.png'
import deleteIcon from './assets/delete.png'

function App() {

  return (
    <>

      {/* NAVBAR */}

      <header className="navbar">

        <div className="logo">
          J&A Cocina
        </div>

        <nav>
          <a href="#inicio">Inicio</a>
          <a href="#panel">Panel</a>
          <a href="#menu">Menú</a>
          <a href="#registro">Registro</a>
          <a href="#pedidos">Pedidos</a>
          <a href="#ofertas">Ofertas</a>
        </nav>

      </header>

      {/* INICIO */}

      <section className="hero" id="inicio">

        <div className="overlay">

          <h1>Sabores del Mundo</h1>

          <p>
            Restaurante internacional con comidas típicas de diferentes países
          </p>

          <button className="ordenar-btn">
            Ordenar Ahora
          </button>

        </div>

      </section>

      {/* PANEL PRINCIPAL */}

      <section className="cards" id="panel">

        <div className="card naranja">

          <div className="icono">
            <img src={deliveryIcon} alt="" />
          </div>

          <h2>Pedido a Domicilio</h2>

          <p>
            Recibe tus comidas favoritas en tu hogar
          </p>

        </div>

        <div className="card verde">

          <div className="icono">
            <img src={localIcon} alt="" />
          </div>

          <h2>Ordenes en Local</h2>

          <p>
            Disfruta de nuestro ambiente y atención
          </p>

        </div>

        <div className="card azul">

          <div className="icono">
            <img src={timeIcon} alt="" />
          </div>

          <h2>Servicio Rápido</h2>

          <p>
            Preparamos los pedidos rápidamente
          </p>

        </div>

      </section>

      {/* MENU */}

      <section className="menu-section" id="menu">

        <h2 className="titulo-menu">
          Menú Internacional
        </h2>

        <div className="menu-grid">

          <div className="menu-card">
            <h3>🇦🇷 Argentina</h3>

            <ul>
              <li>Asado — $18.000</li>
              <li>Empanadas — $7.500</li>
              <li>Milanesa — $12.000</li>
              <li>Locro — $10.500</li>
              <li>Choripán — $8.000</li>
              <li>Humita — $7.000</li>
            </ul>
          </div>

          <div className="menu-card">
            <h3>🇧🇴 Bolivia</h3>

            <ul>
              <li>Salteñas — $6.500</li>
              <li>Pique Macho — $15.000</li>
              <li>Silpancho — $13.000</li>
              <li>Fricasé — $11.000</li>
              <li>Sopa de Maní — $9.000</li>
              <li>Anticucho — $8.500</li>
            </ul>
          </div>

          <div className="menu-card">
            <h3>🇵🇪 Perú</h3>

            <ul>
              <li>Ceviche — $16.000</li>
              <li>Lomo Saltado — $14.000</li>
              <li>Ají de Gallina — $12.000</li>
              <li>Pollo a la Brasa — $15.000</li>
              <li>Causa Limeña — $9.500</li>
              <li>Arroz Chaufa — $11.500</li>
            </ul>
          </div>

          <div className="menu-card">
            <h3>🇫🇷 Francia</h3>

            <ul>
              <li>Croissant — $5.000</li>
              <li>Ratatouille — $12.500</li>
              <li>Crème Brûlée — $7.500</li>
              <li>Boeuf Bourguignon — $18.000</li>
              <li>Quiche Lorraine — $11.000</li>
              <li>Soupe à l’Oignon — $8.500</li>
            </ul>
          </div>

          <div className="menu-card">
            <h3>🇮🇹 Italia</h3>

            <ul>
              <li>Pizza Napolitana — $13.000</li>
              <li>Lasaña — $14.500</li>
              <li>Risotto — $12.000</li>
              <li>Pasta Carbonara — $13.500</li>
              <li>Tiramisú — $8.000</li>
              <li>Ravioles — $11.500</li>
            </ul>
          </div>

          <div className="menu-card">
            <h3>🇨🇳 China</h3>

            <ul>
              <li>Pato Pekín — $19.000</li>
              <li>Chow Mein — $12.500</li>
              <li>Dim Sum — $10.000</li>
              <li>Arroz Frito — $9.500</li>
              <li>Rollitos Primavera — $7.000</li>
              <li>Cerdo Agridulce — $13.000</li>
            </ul>
          </div>

          <div className="menu-card">
            <h3>🇪🇸 España</h3>

            <ul>
              <li>Paella — $17.000</li>
              <li>Tortilla Española — $9.000</li>
              <li>Gazpacho — $8.000</li>
              <li>Jamón Ibérico — $16.000</li>
              <li>Churros — $6.500</li>
              <li>Croquetas — $8.500</li>
            </ul>
          </div>

        </div>

      </section>
        {/* REGISTRO */}

<section className="registro-section" id="registro">

  <h2>Registro de Usuario</h2>

  <p className="registro-texto">
    Completa tus datos para crear tu cuenta
  </p>

  <div className="registro-formulario">

    <input
      type="text"
      placeholder="Nombre completo"
    />

    <input
      type="email"
      placeholder="Correo electrónico"
    />

    <input
      type="text"
      placeholder="Teléfono"
    />

    <input
      type="text"
      placeholder="Dirección de entrega"
    />

    <input
      type="password"
      placeholder="Contraseña"
    />

    <button className="crear-btn">
      Crear Cuenta
    </button>

  </div>

</section>
      {/* PEDIDOS */}

      <section className="pedidos-section" id="pedidos">

        <div className="pedidos-header">

          <h2>Lista de Pedidos</h2>

          <button className="nuevo-btn">
            + Nuevo Pedido
          </button>

        </div>

        {/* FORMULARIO */}

        <div className="formulario">

          <input type="text" placeholder="Nombre del cliente" />

          <input type="text" placeholder="Platillo" />

          <input type="number" placeholder="Cantidad" />

          <button className="guardar-btn">
            Guardar Pedido
          </button>

        </div>

        {/* TABLA */}

        <table className="tabla-pedidos">

          <thead>

            <tr>
              <th>ID</th>
              <th>Cliente</th>
              <th>Pedido</th>
              <th>Tipo</th>
              <th>Fecha / Hora</th>
              <th>Total</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>

          </thead>

          <tbody>

            <tr>

              <td>#1</td>
              <td>María González</td>
              <td>Empanadas</td>
              <td>Domicilio</td>
              <td>15/05/2026 - 17:30</td>
              <td>$7.500</td>

              <td>
                <span className="estado preparando">
                  Preparando
                </span>
              </td>

              <td className="acciones">

                <button className="editar-btn">
                  <img src={editIcon} alt="" />
                </button>

                <button className="eliminar-btn">
                  <img src={deleteIcon} alt="" />
                </button>

              </td>

            </tr>

            <tr>

              <td>#2</td>
              <td>Carlos Rodríguez</td>
              <td>Pizza Napolitana</td>
              <td>Local</td>
              <td>15/05/2026 - 18:15</td>
              <td>$13.000</td>

              <td>
                <span className="estado listo">
                  Listo
                </span>
              </td>

              <td className="acciones">

                <button className="editar-btn">
                  <img src={editIcon} alt="" />
                </button>

                <button className="eliminar-btn">
                  <img src={deleteIcon} alt="" />
                </button>

              </td>

            </tr>

          </tbody>

        </table>

      </section>

      {/* OFERTAS */}

      <section className="ofertas-section" id="ofertas">

        <h2>Ofertas y Combos</h2>

        <div className="ofertas-grid">

          <div className="oferta-card">
            <h3>Combo Familiar</h3>
            <p>2 Pizzas + Gaseosa</p>
            <span>$22.000</span>
          </div>

          <div className="oferta-card">
            <h3>Promo Argentina</h3>
            <p>Empanadas + Choripán</p>
            <span>$13.500</span>
          </div>

          <div className="oferta-card">
            <h3>Promo Italia</h3>
            <p>Pasta + Tiramisú</p>
            <span>$18.000</span>
          </div>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="footer">

        <p>© 2026 J&A Cocina</p>

        <p>
          Horario: Lun a Dom 11:00 AM - 10:00 PM
        </p>

      </footer>

    </>
  )
}

export default App