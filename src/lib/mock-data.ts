export type LeadStatus = "Nuevo" | "Contactado" | "Calificado" | "Perdido";
export type Priority = "Alta" | "Media" | "Baja";
export type OportunidadStage = "Prospecto" | "Propuesta" | "Negociación" | "Cerrado";

export interface Lead { id: number; nombre: string; empresa: string; email: string; telefono: string; status: LeadStatus; valor: number; fuente: string; fecha: string; }
export interface Cliente { id: number; nombre: string; empresa: string; email: string; telefono: string; direccion: string; totalCompras: number; ultimaCompra: string; notas: string; }
export interface Tarea { id: number; titulo: string; descripcion: string; prioridad: Priority; completada: boolean; fechaLimite: string; asignado: string; }
export interface Oportunidad { id: number; nombre: string; empresa: string; valor: number; etapa: OportunidadStage; probabilidad: number; contacto: string; fechaCierre: string; }
export interface Cita { id: number; titulo: string; cliente: string; fecha: string; horaInicio: string; horaFin: string; tipo: string; notas: string; }

export const leads: Lead[] = [
  { id:1, nombre:"Carlos Mendoza", empresa:"TechSoft SA", email:"carlos@techsoft.mx", telefono:"+52 55 1234 5678", status:"Nuevo", valor:25000, fuente:"LinkedIn", fecha:"2026-03-01" },
  { id:2, nombre:"María García", empresa:"Innovatech", email:"maria@innovatech.com", telefono:"+52 33 9876 5432", status:"Contactado", valor:45000, fuente:"Referencia", fecha:"2026-02-28" },
  { id:3, nombre:"Roberto Sánchez", empresa:"DataFlow Corp", email:"roberto@dataflow.mx", telefono:"+52 81 5555 1234", status:"Calificado", valor:80000, fuente:"Web", fecha:"2026-02-25" },
  { id:4, nombre:"Ana López", empresa:"CloudNet MX", email:"ana@cloudnet.mx", telefono:"+52 55 7777 8888", status:"Nuevo", valor:35000, fuente:"Google Ads", fecha:"2026-03-02" },
  { id:5, nombre:"Fernando Torres", empresa:"Digital Prime", email:"fernando@digitalprime.com", telefono:"+52 33 4444 5555", status:"Perdido", valor:15000, fuente:"Evento", fecha:"2026-02-15" },
  { id:6, nombre:"Laura Martínez", empresa:"SmartBiz", email:"laura@smartbiz.mx", telefono:"+52 55 2222 3333", status:"Calificado", valor:92000, fuente:"LinkedIn", fecha:"2026-02-20" },
  { id:7, nombre:"Diego Ramírez", empresa:"NetVision", email:"diego@netvision.mx", telefono:"+52 81 6666 7777", status:"Contactado", valor:55000, fuente:"Web", fecha:"2026-03-03" },
  { id:8, nombre:"Patricia Flores", empresa:"EcoTech", email:"patricia@ecotech.mx", telefono:"+52 55 8888 9999", status:"Nuevo", valor:28000, fuente:"Referencia", fecha:"2026-03-04" },
  { id:9, nombre:"Javier Hernández", empresa:"Grupo Atlas", email:"javier@grupoatlas.mx", telefono:"+52 33 1111 2222", status:"Calificado", valor:120000, fuente:"Evento", fecha:"2026-02-10" },
  { id:10, nombre:"Sofía Rivera", empresa:"MedTech Solutions", email:"sofia@medtech.mx", telefono:"+52 55 3333 4444", status:"Contactado", valor:67000, fuente:"Google Ads", fecha:"2026-02-22" },
  { id:11, nombre:"Miguel Ángel Ruiz", empresa:"FinanzaPro", email:"miguel@finanzapro.mx", telefono:"+52 81 9999 0000", status:"Nuevo", valor:42000, fuente:"LinkedIn", fecha:"2026-03-05" },
  { id:12, nombre:"Valentina Castro", empresa:"LogiTrans", email:"valentina@logitrans.mx", telefono:"+52 33 5555 6666", status:"Perdido", valor:18000, fuente:"Web", fecha:"2026-01-28" },
  { id:13, nombre:"Andrés Morales", empresa:"ConsultaMax", email:"andres@consultamax.mx", telefono:"+52 55 4444 5555", status:"Calificado", valor:75000, fuente:"Referencia", fecha:"2026-02-18" },
  { id:14, nombre:"Camila Vargas", empresa:"BioLab MX", email:"camila@biolab.mx", telefono:"+52 81 7777 8888", status:"Nuevo", valor:38000, fuente:"Google Ads", fecha:"2026-03-06" },
  { id:15, nombre:"Alejandro Cruz", empresa:"AgroTech", email:"alejandro@agrotech.mx", telefono:"+52 33 8888 9999", status:"Contactado", valor:95000, fuente:"Evento", fecha:"2026-02-12" },
  { id:16, nombre:"Isabella Guzmán", empresa:"StyleHouse", email:"isabella@stylehouse.mx", telefono:"+52 55 6666 7777", status:"Nuevo", valor:22000, fuente:"LinkedIn", fecha:"2026-03-07" },
  { id:17, nombre:"Emilio Peña", empresa:"BuildPro", email:"emilio@buildpro.mx", telefono:"+52 81 3333 4444", status:"Calificado", valor:150000, fuente:"Web", fecha:"2026-02-05" },
  { id:18, nombre:"Daniela Ortega", empresa:"EduSmart", email:"daniela@edusmart.mx", telefono:"+52 33 2222 3333", status:"Perdido", valor:12000, fuente:"Referencia", fecha:"2026-01-20" },
  { id:19, nombre:"Ricardo Aguilar", empresa:"PowerGrid", email:"ricardo@powergrid.mx", telefono:"+52 55 9999 0000", status:"Contactado", valor:88000, fuente:"Google Ads", fecha:"2026-02-26" },
  { id:20, nombre:"Gabriela Navarro", empresa:"FoodChain MX", email:"gabriela@foodchain.mx", telefono:"+52 81 1111 2222", status:"Nuevo", valor:30000, fuente:"Evento", fecha:"2026-03-08" },
  { id:21, nombre:"Héctor Vega", empresa:"AutoParts MX", email:"hector@autoparts.mx", telefono:"+52 33 7777 8888", status:"Calificado", valor:65000, fuente:"LinkedIn", fecha:"2026-02-14" },
  { id:22, nombre:"Natalia Reyes", empresa:"TravelMax", email:"natalia@travelmax.mx", telefono:"+52 55 5555 6666", status:"Contactado", valor:48000, fuente:"Web", fecha:"2026-03-01" },
  { id:23, nombre:"Oscar Delgado", empresa:"SecureNet", email:"oscar@securenet.mx", telefono:"+52 81 4444 5555", status:"Nuevo", valor:56000, fuente:"Referencia", fecha:"2026-03-03" },
  { id:24, nombre:"Lucía Pacheco", empresa:"GreenEnergy", email:"lucia@greenenergy.mx", telefono:"+52 33 6666 7777", status:"Perdido", valor:20000, fuente:"Google Ads", fecha:"2026-01-15" },
  { id:25, nombre:"Pablo Jiménez", empresa:"MediaPro", email:"pablo@mediapro.mx", telefono:"+52 55 8888 9999", status:"Calificado", valor:110000, fuente:"Evento", fecha:"2026-02-08" },
  { id:26, nombre:"Elena Domínguez", empresa:"PharmaCare", email:"elena@pharmacare.mx", telefono:"+52 81 2222 3333", status:"Nuevo", valor:73000, fuente:"LinkedIn", fecha:"2026-03-05" },
  { id:27, nombre:"Sergio Cabrera", empresa:"RoboTech", email:"sergio@robotech.mx", telefono:"+52 33 9999 0000", status:"Contactado", valor:140000, fuente:"Web", fecha:"2026-02-17" },
  { id:28, nombre:"Carmen Salazar", empresa:"LegalPro", email:"carmen@legalpro.mx", telefono:"+52 55 1111 2222", status:"Calificado", valor:52000, fuente:"Referencia", fecha:"2026-02-23" },
  { id:29, nombre:"Tomás Guerrero", empresa:"AirTech", email:"tomas@airtech.mx", telefono:"+52 81 5555 6666", status:"Nuevo", valor:33000, fuente:"Google Ads", fecha:"2026-03-07" },
  { id:30, nombre:"Adriana Campos", empresa:"WaterWorks", email:"adriana@waterworks.mx", telefono:"+52 33 3333 4444", status:"Perdido", valor:16000, fuente:"Evento", fecha:"2026-01-25" },
  { id:31, nombre:"Raúl Espinoza", empresa:"SolarMax", email:"raul@solarmax.mx", telefono:"+52 55 7777 8888", status:"Contactado", valor:98000, fuente:"LinkedIn", fecha:"2026-02-19" },
  { id:32, nombre:"Verónica Luna", empresa:"DesignHub", email:"veronica@designhub.mx", telefono:"+52 81 8888 9999", status:"Nuevo", valor:27000, fuente:"Web", fecha:"2026-03-08" },
];

export const clientes: Cliente[] = [
  { id:1, nombre:"Roberto Sánchez", empresa:"DataFlow Corp", email:"roberto@dataflow.mx", telefono:"+52 81 5555 1234", direccion:"Av. Constitución 456, Monterrey", totalCompras:280000, ultimaCompra:"2026-02-20", notas:"Cliente premium" },
  { id:2, nombre:"Laura Martínez", empresa:"SmartBiz", email:"laura@smartbiz.mx", telefono:"+52 55 2222 3333", direccion:"Calle Reforma 789, CDMX", totalCompras:192000, ultimaCompra:"2026-02-15", notas:"Expansión Q2" },
  { id:3, nombre:"Javier Hernández", empresa:"Grupo Atlas", email:"javier@grupoatlas.mx", telefono:"+52 33 1111 2222", direccion:"Blvd. López Mateos 123, Guadalajara", totalCompras:450000, ultimaCompra:"2026-01-30", notas:"Cuenta corporativa" },
  { id:4, nombre:"Andrés Morales", empresa:"ConsultaMax", email:"andres@consultamax.mx", telefono:"+52 55 4444 5555", direccion:"Paseo de la Reforma 1010, CDMX", totalCompras:175000, ultimaCompra:"2026-02-28", notas:"Renovación abril" },
  { id:5, nombre:"Emilio Peña", empresa:"BuildPro", email:"emilio@buildpro.mx", telefono:"+52 81 3333 4444", direccion:"Av. Ruiz Cortines 567, Monterrey", totalCompras:520000, ultimaCompra:"2026-03-01", notas:"Infraestructura" },
  { id:6, nombre:"Héctor Vega", empresa:"AutoParts MX", email:"hector@autoparts.mx", telefono:"+52 33 7777 8888", direccion:"Calle Independencia 234, Guadalajara", totalCompras:165000, ultimaCompra:"2026-02-10", notas:"Inventario" },
  { id:7, nombre:"Pablo Jiménez", empresa:"MediaPro", email:"pablo@mediapro.mx", telefono:"+52 55 8888 9999", direccion:"Av. Insurgentes 1500, CDMX", totalCompras:310000, ultimaCompra:"2026-02-25", notas:"Reportes avanzados" },
  { id:8, nombre:"Carmen Salazar", empresa:"LegalPro", email:"carmen@legalpro.mx", telefono:"+52 55 1111 2222", direccion:"Calle Juárez 890, CDMX", totalCompras:152000, ultimaCompra:"2026-02-18", notas:"Compliance" },
  { id:9, nombre:"María García", empresa:"Innovatech", email:"maria@innovatech.com", telefono:"+52 33 9876 5432", direccion:"Av. Vallarta 2345, Guadalajara", totalCompras:245000, ultimaCompra:"2026-03-05", notas:"Startup crecimiento" },
  { id:10, nombre:"Sergio Cabrera", empresa:"RoboTech", email:"sergio@robotech.mx", telefono:"+52 33 9999 0000", direccion:"Av. Tecnológico 678, Querétaro", totalCompras:380000, ultimaCompra:"2026-03-02", notas:"Automatización" },
  { id:11, nombre:"Sofía Rivera", empresa:"MedTech Solutions", email:"sofia@medtech.mx", telefono:"+52 55 3333 4444", direccion:"Av. Universidad 345, CDMX", totalCompras:210000, ultimaCompra:"2026-02-22", notas:"Sector salud" },
  { id:12, nombre:"Alejandro Cruz", empresa:"AgroTech", email:"alejandro@agrotech.mx", telefono:"+52 33 8888 9999", direccion:"Carr. Chapala 890, Guadalajara", totalCompras:295000, ultimaCompra:"2026-02-12", notas:"Agro tech" },
  { id:13, nombre:"Ricardo Aguilar", empresa:"PowerGrid", email:"ricardo@powergrid.mx", telefono:"+52 55 9999 0000", direccion:"Av. Revolución 567, CDMX", totalCompras:420000, ultimaCompra:"2026-02-26", notas:"Energía" },
  { id:14, nombre:"Raúl Espinoza", empresa:"SolarMax", email:"raul@solarmax.mx", telefono:"+52 55 7777 8888", direccion:"Calle Sol 123, Querétaro", totalCompras:185000, ultimaCompra:"2026-02-19", notas:"Solar panels" },
  { id:15, nombre:"Natalia Reyes", empresa:"TravelMax", email:"natalia@travelmax.mx", telefono:"+52 55 5555 6666", direccion:"Av. Turismo 456, Cancún", totalCompras:135000, ultimaCompra:"2026-03-01", notas:"Turismo" },
];

export const tareas: Tarea[] = [
  { id:1, titulo:"Llamar a Carlos Mendoza", descripcion:"Seguimiento propuesta TechSoft", prioridad:"Alta", completada:false, fechaLimite:"2026-03-10", asignado:"Juan Pérez" },
  { id:2, titulo:"Enviar cotización CloudNet", descripcion:"Preparar propuesta para Ana López", prioridad:"Alta", completada:false, fechaLimite:"2026-03-11", asignado:"María Rodríguez" },
  { id:3, titulo:"Actualizar CRM leads", descripcion:"Migrar datos del Excel", prioridad:"Media", completada:true, fechaLimite:"2026-03-08", asignado:"Juan Pérez" },
  { id:4, titulo:"Reunión equipo ventas", descripcion:"Revisión metas Q1", prioridad:"Alta", completada:false, fechaLimite:"2026-03-12", asignado:"Director Comercial" },
  { id:5, titulo:"Preparar demo DataFlow", descripcion:"Demo personalizada para Roberto", prioridad:"Alta", completada:false, fechaLimite:"2026-03-13", asignado:"Técnico Senior" },
  { id:6, titulo:"Seguimiento Innovatech", descripcion:"Contactar María García", prioridad:"Media", completada:false, fechaLimite:"2026-03-14", asignado:"María Rodríguez" },
  { id:7, titulo:"Revisar contrato BuildPro", descripcion:"Validar términos legales", prioridad:"Alta", completada:false, fechaLimite:"2026-03-10", asignado:"Legal" },
  { id:8, titulo:"Crear presentación Q1", descripcion:"Resultados primer trimestre", prioridad:"Media", completada:false, fechaLimite:"2026-03-15", asignado:"Juan Pérez" },
  { id:9, titulo:"Enviar factura MediaPro", descripcion:"Factura servicio febrero", prioridad:"Baja", completada:true, fechaLimite:"2026-03-05", asignado:"Contabilidad" },
  { id:10, titulo:"Capacitación nuevo CRM", descripcion:"Entrenar equipo módulo reportes", prioridad:"Media", completada:false, fechaLimite:"2026-03-16", asignado:"TI" },
  { id:11, titulo:"Propuesta GreenEnergy", descripcion:"Redactar propuesta energía solar", prioridad:"Baja", completada:false, fechaLimite:"2026-03-17", asignado:"María Rodríguez" },
  { id:12, titulo:"Auditoría cuentas Q4", descripcion:"Revisar cierres Q4 2025", prioridad:"Baja", completada:true, fechaLimite:"2026-03-01", asignado:"Contabilidad" },
  { id:13, titulo:"Networking evento CDMX", descripcion:"Asistir a expo tecnología", prioridad:"Media", completada:false, fechaLimite:"2026-03-20", asignado:"Director Comercial" },
  { id:14, titulo:"Actualizar landing page", descripcion:"Nuevo diseño para campaña Q2", prioridad:"Baja", completada:false, fechaLimite:"2026-03-18", asignado:"Marketing" },
  { id:15, titulo:"Cerrar deal Grupo Atlas", descripcion:"Negociación final con Javier", prioridad:"Alta", completada:false, fechaLimite:"2026-03-11", asignado:"Director Comercial" },
  { id:16, titulo:"Setup servidor staging", descripcion:"Preparar ambiente pruebas", prioridad:"Media", completada:true, fechaLimite:"2026-03-06", asignado:"TI" },
  { id:17, titulo:"Diseñar email campaign", descripcion:"Campaña leads fríos marzo", prioridad:"Baja", completada:false, fechaLimite:"2026-03-19", asignado:"Marketing" },
  { id:18, titulo:"Revisar métricas ads", descripcion:"Performance Google Ads feb", prioridad:"Media", completada:false, fechaLimite:"2026-03-12", asignado:"Marketing" },
  { id:19, titulo:"Onboarding SecureNet", descripcion:"Configurar cuenta nueva", prioridad:"Alta", completada:false, fechaLimite:"2026-03-10", asignado:"Soporte" },
  { id:20, titulo:"Backup base de datos", descripcion:"Backup mensual producción", prioridad:"Alta", completada:true, fechaLimite:"2026-03-01", asignado:"TI" },
];

export const oportunidades: Oportunidad[] = [
  { id:1, nombre:"Implementación CRM TechSoft", empresa:"TechSoft SA", valor:250000, etapa:"Prospecto", probabilidad:20, contacto:"Carlos Mendoza", fechaCierre:"2026-04-15" },
  { id:2, nombre:"Migración Cloud Innovatech", empresa:"Innovatech", valor:450000, etapa:"Propuesta", probabilidad:50, contacto:"María García", fechaCierre:"2026-04-01" },
  { id:3, nombre:"Licencias Enterprise DataFlow", empresa:"DataFlow Corp", valor:800000, etapa:"Negociación", probabilidad:75, contacto:"Roberto Sánchez", fechaCierre:"2026-03-20" },
  { id:4, nombre:"Plataforma E-commerce CloudNet", empresa:"CloudNet MX", valor:350000, etapa:"Prospecto", probabilidad:15, contacto:"Ana López", fechaCierre:"2026-05-01" },
  { id:5, nombre:"Consultoría Digital SmartBiz", empresa:"SmartBiz", valor:180000, etapa:"Cerrado", probabilidad:100, contacto:"Laura Martínez", fechaCierre:"2026-02-28" },
  { id:6, nombre:"Sistema ERP Grupo Atlas", empresa:"Grupo Atlas", valor:1200000, etapa:"Negociación", probabilidad:80, contacto:"Javier Hernández", fechaCierre:"2026-03-25" },
  { id:7, nombre:"App Mobile NetVision", empresa:"NetVision", valor:320000, etapa:"Propuesta", probabilidad:40, contacto:"Diego Ramírez", fechaCierre:"2026-04-10" },
  { id:8, nombre:"Automatización BuildPro", empresa:"BuildPro", valor:550000, etapa:"Cerrado", probabilidad:100, contacto:"Emilio Peña", fechaCierre:"2026-03-01" },
  { id:9, nombre:"BI Dashboard ConsultaMax", empresa:"ConsultaMax", valor:275000, etapa:"Propuesta", probabilidad:45, contacto:"Andrés Morales", fechaCierre:"2026-04-05" },
  { id:10, nombre:"Seguridad IT SecureNet", empresa:"SecureNet", valor:420000, etapa:"Prospecto", probabilidad:25, contacto:"Oscar Delgado", fechaCierre:"2026-05-15" },
  { id:11, nombre:"Portal Web MediaPro", empresa:"MediaPro", valor:190000, etapa:"Negociación", probabilidad:70, contacto:"Pablo Jiménez", fechaCierre:"2026-03-18" },
  { id:12, nombre:"IoT Platform RoboTech", empresa:"RoboTech", valor:680000, etapa:"Propuesta", probabilidad:55, contacto:"Sergio Cabrera", fechaCierre:"2026-04-20" },
  { id:13, nombre:"Analytics MedTech", empresa:"MedTech Solutions", valor:310000, etapa:"Prospecto", probabilidad:30, contacto:"Sofía Rivera", fechaCierre:"2026-05-10" },
  { id:14, nombre:"CRM PowerGrid", empresa:"PowerGrid", valor:520000, etapa:"Negociación", probabilidad:65, contacto:"Ricardo Aguilar", fechaCierre:"2026-03-30" },
  { id:15, nombre:"Renovación SolarMax", empresa:"SolarMax", valor:185000, etapa:"Cerrado", probabilidad:100, contacto:"Raúl Espinoza", fechaCierre:"2026-02-15" },
];

export const citas: Cita[] = [
  { id:1, titulo:"Demo CRM", cliente:"Carlos Mendoza - TechSoft", fecha:"2026-03-09", horaInicio:"09:00", horaFin:"10:00", tipo:"Virtual", notas:"Zoom call" },
  { id:2, titulo:"Revisión propuesta", cliente:"María García - Innovatech", fecha:"2026-03-09", horaInicio:"11:00", horaFin:"12:00", tipo:"Presencial", notas:"Oficina cliente" },
  { id:3, titulo:"Firma contrato", cliente:"Roberto Sánchez - DataFlow", fecha:"2026-03-10", horaInicio:"10:00", horaFin:"11:30", tipo:"Presencial", notas:"Traer documentos" },
  { id:4, titulo:"Kick-off proyecto", cliente:"Emilio Peña - BuildPro", fecha:"2026-03-10", horaInicio:"14:00", horaFin:"15:30", tipo:"Virtual", notas:"Teams" },
  { id:5, titulo:"Seguimiento", cliente:"Laura Martínez - SmartBiz", fecha:"2026-03-11", horaInicio:"09:30", horaFin:"10:00", tipo:"Llamada", notas:"Check mensual" },
  { id:6, titulo:"Presentación Q1", cliente:"Javier Hernández - Grupo Atlas", fecha:"2026-03-11", horaInicio:"15:00", horaFin:"16:30", tipo:"Presencial", notas:"Sala ejecutiva" },
  { id:7, titulo:"Capacitación", cliente:"Carmen Salazar - LegalPro", fecha:"2026-03-12", horaInicio:"10:00", horaFin:"12:00", tipo:"Virtual", notas:"Módulo compliance" },
  { id:8, titulo:"Almuerzo networking", cliente:"Pablo Jiménez - MediaPro", fecha:"2026-03-12", horaInicio:"13:00", horaFin:"14:30", tipo:"Presencial", notas:"Restaurante Polanco" },
  { id:9, titulo:"Revisión técnica", cliente:"Sergio Cabrera - RoboTech", fecha:"2026-03-13", horaInicio:"11:00", horaFin:"12:30", tipo:"Virtual", notas:"Arquitectura IoT" },
  { id:10, titulo:"Propuesta comercial", cliente:"Oscar Delgado - SecureNet", fecha:"2026-03-13", horaInicio:"16:00", horaFin:"17:00", tipo:"Virtual", notas:"Primera presentación" },
  { id:11, titulo:"Onboarding", cliente:"Sofía Rivera - MedTech", fecha:"2026-03-14", horaInicio:"09:00", horaFin:"11:00", tipo:"Presencial", notas:"Setup inicial" },
  { id:12, titulo:"Cierre negociación", cliente:"Ricardo Aguilar - PowerGrid", fecha:"2026-03-14", horaInicio:"14:00", horaFin:"15:00", tipo:"Presencial", notas:"Última ronda" },
];

export const leadsPerMonth = [
  { mes:"Oct", leads:18, conversiones:4 }, { mes:"Nov", leads:24, conversiones:6 },
  { mes:"Dic", leads:20, conversiones:5 }, { mes:"Ene", leads:28, conversiones:7 },
  { mes:"Feb", leads:35, conversiones:9 }, { mes:"Mar", leads:32, conversiones:8 },
];

export const ventasPorEtapa = [
  { etapa:"Prospecto", valor:1330000, count:4 },
  { etapa:"Propuesta", valor:1725000, count:4 },
  { etapa:"Negociación", valor:2750000, count:4 },
  { etapa:"Cerrado", valor:915000, count:3 },
];

export const leadsPorFuente = [
  { fuente:"LinkedIn", cantidad:7 }, { fuente:"Web", cantidad:6 },
  { fuente:"Referencia", cantidad:5 }, { fuente:"Google Ads", cantidad:6 },
  { fuente:"Evento", cantidad:5 }, { fuente:"Otro", cantidad:3 },
];

export const pipelineOverTime = [
  { mes:"Oct", valor:2100000 }, { mes:"Nov", valor:2800000 },
  { mes:"Dic", valor:3200000 }, { mes:"Ene", valor:3800000 },
  { mes:"Feb", valor:4500000 }, { mes:"Mar", valor:5200000 },
];

export const conversionFunnel = [
  { etapa:"Leads totales", valor:32 },
  { etapa:"Contactados", valor:20 },
  { etapa:"Calificados", valor:12 },
  { etapa:"Propuesta", valor:8 },
  { etapa:"Cerrados", valor:3 },
];
