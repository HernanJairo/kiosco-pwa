// Datos ficticios exclusivos de Reportes. No se guardan en Firebase.
export const DEMO_FECHA = '2026-11-30'
const catalogo = [
 ['Agua mineral','Bebidas',1200,700,3], ['Gaseosa','Bebidas',2200,1400,4],
 ['Papas fritas','Snacks',1800,1100,12], ['Alfajor','Snacks',1000,600,18],
 ['Galletitas dulces','Galletitas',1600,950,20], ['Galletitas saladas','Galletitas',1400,850,15],
 ['Sándwich','Almuerzos',3500,2100,8], ['Empanada','Almuerzos',1500,900,12],
 ['Lapicera','Útiles',900,450,20], ['Cuaderno','Útiles',3000,1800,10],
 ['Jugo','Bebidas',1500,900,16], ['Carpeta','Útiles',4500,2800,25],
]
export const demoProductos = catalogo.map(([nombre,categoria,precio,costo,stock],i)=>({id:`demo-p${i}`,nombre,categoria,precio,costo,stock,stockMin:5}))
const medios = ['efectivo','transferencia','saldo','fiado']
export const demoVentas = Array.from({length:30},(_,d)=>Array.from({length:8+d%5},(_,j)=>{
 const indices = j%3===0 ? [0,2] : [(d+j*3)%11,(d*2+j+4)%11]
 const items = [...new Set(indices)].map((i,k)=>{const p=demoProductos[i];return {productoId:p.id,nombre:p.nombre,precio:p.precio,costo:p.costo,cantidad:1+(d+j+k)%2}})
 return {id:`demo-v${d+1}-${j}`,fecha:`2026-11-${String(d+1).padStart(2,'0')}T${String(8+j).padStart(2,'0')}:30:00`,metodo:medios[(d+j)%4],estado:'completada',anulada:false,items,total:items.reduce((s,i)=>s+i.precio*i.cantidad,0)}
})).flat()
// Saldos pendientes ficticios, inferiores al total histórico vendido a crédito.
export const demoClientes = [{id:'demo-c1',deuda:18500},{id:'demo-c2',deuda:12400},{id:'demo-c3',deuda:7600}]
