import React from 'react'
import CIcon from '@coreui/icons-react'
import {
  cilBell,
  cilCalculator,
  cilChartPie,
  cilCursor,
  cilDescription,
  cilDrop,
  cilNotes,
  cilPencil,
  cilPuzzle,
  cilSpeedometer,
  cilStar,
} from '@coreui/icons'
import {  CNavItem, CNavTitle } from '@coreui/react'

const _nav = [
  {
    component: CNavItem,
    name: 'Dashboard',
    to: '/dashboard',
    icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
  },
  {
    component: CNavTitle,
    name: 'Ventas',
  },
  {
    component: CNavItem,
    name: 'Ventas',
    to: '/facturas',
    icon: <i style={{ width: '30px' }} className="fa-solid fa-file-invoice-dollar nav-icon"></i>,
  },
  {
    component: CNavItem,
    name: 'Cotizaciones',
    to: '/cotizaciones',
    icon: <i style={{ width: '30px' }} className="fa-solid fa-file-lines nav-icon"></i>,
  },
  {
    component: CNavItem,
    name: 'Entregas / Pedidos',
    to: '/pedidos',
    icon: <i style={{ width: '30px' }} className="fa-solid fa-truck-ramp-box nav-icon"></i>,
  },
  {
    component: CNavItem,
    name: 'Movimiento de Caja',
    to: '/movimientos-cajas',
    icon: <i style={{ width: '30px' }} className="fa-solid fa-cash-register nav-icon"></i>,
  },
  {
    component: CNavItem,
    name: 'Vendedores',
    to: '/vendedores',
    icon: <i style={{ width: '30px' }} className="fa-solid fa-user-tie nav-icon"></i>,
  },
  {
    component: CNavTitle,
    name: 'Compras',
  },
  {
    component: CNavItem,
    name: 'Compras',
    to: '/facturas-compra',
    icon: <i style={{ width: '30px' }} className="fa-solid fa-file-invoice nav-icon"></i>,
  },
  {
    component: CNavItem,
    name: 'Proveedores',
    to: '/proveedores',
    icon: <i style={{ width: '30px' }} className="fa-solid fa-truck-field nav-icon"></i>,
  },
  {
    component: CNavTitle,
    name: 'Productos e Inventario',
  },
  {
    component: CNavItem,
    name: 'Productos',
    to: '/productos',
    icon: <i style={{ width: '30px' }} className="fa-solid fa-box nav-icon"></i>,
  },
  {
    component: CNavItem,
    name: 'Categorias',
    to: '/categorias',
    icon: <i style={{ width: '30px' }} className="fa-solid fa-list nav-icon"></i>,
  },
  {
    component: CNavItem,
    name: 'Inventario',
    to: '/inventario',
    icon: <i style={{ width: '30px' }} className="fa-solid fa-warehouse nav-icon"></i>,
  },
  {
    component: CNavTitle,
    name: 'Clientes',
  },
  {
    component: CNavItem,
    name: 'Clientes',
    to: '/clientes',
    icon: <i style={{ width: '30px' }} className="fa-solid fa-users nav-icon"></i>,
  },
  {
    component: CNavItem,
    name: 'Actividades',
    to: '/actividades',
    icon: <i style={{ width: '30px' }} className="fa-solid fa-calendar-days nav-icon"></i>,
  },
  {
    component: CNavTitle,
    name: 'Reportes',
  },
  {
    component: CNavItem,
    name: 'Metricas',
    to: '/metricas',
    icon: <i style={{ width: '30px' }} className="fa-solid fa-chart-line nav-icon"></i>,
  },
  {
    component: CNavTitle,
    name: 'Configuraciones',
  },
  {
    component: CNavItem,
    name: 'Empresa',
    to: '/empresa',
    icon: <i style={{ width: '30px' }} className="fa-solid fa-building nav-icon"></i>,
  },
  {
    component: CNavItem,
    name: 'Usuarios',
    to: '/usuarios',
    icon: <i style={{ width: '30px' }} className="fa-solid fa-user-gear nav-icon"></i>,
  },
  {
    component: CNavItem,
    name: 'Cajas',
    to: '/cajas',
    icon: <i style={{ width: '30px' }} className="fa-solid fa-box-archive nav-icon"></i>,
  },
  {
    component: CNavItem,
    name: 'LOGS',
    to: '/logs',
    icon: <i style={{ width: '30px' }} className="fa-solid fa-terminal nav-icon"></i>,
  },
]

export default _nav
