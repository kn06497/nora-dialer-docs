export interface Section {
  id: string
  es: string
  en: string
  pages: { slug: string; es: string; en: string }[]
}

// Orden del menú lateral. Cada página existe en docs/<id>/<slug>.md y docs/en/<id>/<slug>.md
export const sections: Section[] = [
  {
    id: 'guide', es: 'Primeros pasos', en: 'Get started',
    pages: [
      { slug: 'introduction', es: 'Qué es Nora Dialer', en: 'What Nora Dialer is' },
      { slug: 'access', es: 'Entrar y personalizar tu sesión', en: 'Sign in and personalize your session' },
      { slug: 'interface', es: 'Moverse por el panel', en: 'Finding your way around the panel' },
      { slug: 'first-steps', es: 'Tu primera campaña', en: 'Your first campaign' }
    ]
  },
  {
    id: 'agent', es: 'Consola del agente', en: 'Agent console',
    pages: [
      { slug: 'overview', es: 'Consola del agente', en: 'Agent console' },
      { slug: 'calls', es: 'Atender y hacer llamadas', en: 'Taking and placing calls' },
      { slug: 'form-script', es: 'Ficha, guion y formulario', en: 'Customer record, script and form' },
      { slug: 'transfers', es: 'Transferir una llamada', en: 'Transferring a call' },
      { slug: 'outcomes-callbacks', es: 'Resultado de la llamada y devoluciones', en: 'Call outcome and callbacks' },
      { slug: 'pauses', es: 'Pausas', en: 'Pauses' },
      { slug: 'my-calls', es: 'Mis llamadas y grabaciones', en: 'My calls and recordings' },
      { slug: 'my-metrics', es: 'Mis métricas', en: 'My metrics' },
      { slug: 'whatsapp', es: 'WhatsApp del agente', en: 'WhatsApp for agents' },
      { slug: 'team-chat', es: 'Chat del equipo', en: 'Team chat' }
    ]
  },
  {
    id: 'supervisor', es: 'Supervisión', en: 'Supervision',
    pages: [
      { slug: 'home', es: 'Inicio', en: 'Home' },
      { slug: 'live', es: 'Supervisar en vivo', en: 'Live supervision' },
      { slug: 'wallboard', es: 'Wallboard', en: 'Wallboard' },
      { slug: 'pending', es: 'Pendientes de hoy', en: 'Today\'s to-do list' },
      { slug: 'recordings', es: 'Grabaciones y análisis', en: 'Recordings and analysis' }
    ]
  },
  {
    id: 'campaigns', es: 'Campañas y formularios', en: 'Campaigns and forms',
    pages: [
      { slug: 'overview', es: 'Crear y administrar campañas', en: 'Creating and managing campaigns' },
      { slug: 'general', es: 'General: datos, canal y horario', en: 'General: details, channel and schedule' },
      { slug: 'dialing', es: 'Marcación: cómo salen las llamadas', en: 'Dialing: how calls go out' },
      { slug: 'agents', es: 'Agentes: pantalla, CRM y grabación', en: 'Agents: screen, CRM and recording' },
      { slug: 'results', es: 'Resultados: estados, pausas y reintentos', en: 'Results: statuses, pauses and retries' },
      { slug: 'transfers', es: 'Transferencias de la campaña', en: 'Campaign transfers' },
      { slug: 'data-actions', es: 'Datos y acciones', en: 'Data and actions' },
      { slug: 'forms', es: 'Formularios de captura', en: 'Data collection forms' }
    ]
  },
  {
    id: 'customers', es: 'Clientes', en: 'Customers',
    pages: [
      { slug: 'lists', es: 'Bases de clientes', en: 'Customer lists' },
      { slug: 'import', es: 'Cargar clientes', en: 'Importing customers' },
      { slug: 'search', es: 'Buscar un cliente', en: 'Finding a customer' }
    ]
  },
  {
    id: 'ivr', es: 'Asistente virtual', en: 'Virtual assistant',
    pages: [
      { slug: 'overview', es: 'Asistente virtual', en: 'Virtual assistant' },
      { slug: 'editor', es: 'Editor del asistente', en: 'Assistant editor' },
      { slug: 'steps', es: 'Pasos disponibles', en: 'Available steps' },
      { slug: 'ai-agent', es: 'Agente de IA', en: 'AI agent' },
      { slug: 'test-publish', es: 'Probar y publicar', en: 'Testing and publishing' }
    ]
  },
  {
    id: 'inbound', es: 'Atención entrante', en: 'Inbound service',
    pages: [
      { slug: 'teams', es: 'Equipos de atención', en: 'Inbound teams' },
      { slug: 'numbers', es: 'Números de contacto', en: 'Contact numbers' },
      { slug: 'blocked', es: 'Números bloqueados', en: 'Blocked numbers' },
      { slug: 'schedules', es: 'Horarios para llamar', en: 'Calling schedules' },
      { slug: 'video', es: 'Videoasistencia', en: 'Video assistance' }
    ]
  },
  {
    id: 'whatsapp', es: 'WhatsApp', en: 'WhatsApp',
    pages: [
      { slug: 'accounts', es: 'Cuentas de WhatsApp', en: 'WhatsApp accounts' },
      { slug: 'meta', es: 'Conectar con Meta', en: 'Connecting with Meta' },
      { slug: 'calls', es: 'Llamadas por WhatsApp', en: 'WhatsApp calls' },
      { slug: 'templates', es: 'Plantillas de mensajes', en: 'Message templates' },
      { slug: 'conversations', es: 'Conversaciones y contactos', en: 'Conversations and contacts' }
    ]
  },
  {
    id: 'reports', es: 'Reportes y dashboards', en: 'Reports and dashboards',
    pages: [
      { slug: 'dashboards', es: 'Dashboards', en: 'Dashboards' },
      { slug: 'agents', es: 'Rendimiento del equipo', en: 'Team performance' },
      { slug: 'calls', es: 'Llamadas realizadas', en: 'Outbound calls' },
      { slug: 'inbound', es: 'Llamadas recibidas', en: 'Inbound calls' },
      { slug: 'business', es: 'Resultados comerciales', en: 'Business results' }
    ]
  },
  {
    id: 'settings', es: 'Equipo y ajustes', en: 'Team and settings',
    pages: [
      { slug: 'people', es: 'Personas', en: 'People' },
      { slug: 'teams', es: 'Equipos de trabajo', en: 'Teams' },
      { slug: 'permissions', es: 'Permisos', en: 'Permissions' },
      { slug: 'outcomes', es: 'Resultados de llamada', en: 'Call outcomes' },
      { slug: 'audio', es: 'Audios y locuciones', en: 'Audio files and prompts' },
      { slug: 'voicemail', es: 'Buzones de voz', en: 'Voicemail boxes' },
      { slug: 'do-not-call', es: 'Lista «No llamar»', en: 'Do not call list' },
      { slug: 'branding', es: 'Marca y colores', en: 'Branding and colors' },
      { slug: 'phone-lines', es: 'Líneas telefónicas', en: 'Phone lines' },
      { slug: 'amd', es: 'Detección de buzón de voz', en: 'Answering machine detection' },
      { slug: 'analysis', es: 'Análisis de conversaciones', en: 'Conversation analysis' },
      { slug: 'backup', es: 'Almacenamiento de grabaciones', en: 'Recordings storage' },
      { slug: 'advanced', es: 'Ajustes avanzados', en: 'Advanced settings' },
      { slug: 'license', es: 'Mi licencia', en: 'My license' },
      { slug: 'team-chat', es: 'Ajustes y revisión del chat del equipo', en: 'Team chat settings and review' }
    ]
  },
  {
    id: 'api', es: 'Integraciones por API', en: 'API integrations',
    pages: [
      { slug: 'overview', es: 'API para integraciones', en: 'Integration API' },
      { slug: 'leads', es: 'Carga de clientes', en: 'Loading customers' },
      { slug: 'recordings', es: 'Grabaciones', en: 'Recordings' },
      { slug: 'agent', es: 'Agente: clic para llamar', en: 'Agent: click to call' },
      { slug: 'crm-phone', es: 'Teléfono dentro de tu CRM', en: 'Phone inside your CRM' },
      { slug: 'video-links', es: 'Enlaces de videollamada', en: 'Video call links' },
      { slug: 'video-widget', es: 'Videollamada en tu página web', en: 'Video call on your website' }
    ]
  },
  {
    id: 'system', es: 'Sistema y ayuda', en: 'System and help',
    pages: [
      { slug: 'health', es: 'Salud del sistema', en: 'System health' },
      { slug: 'architecture', es: 'Arquitectura', en: 'Architecture' },
      { slug: 'installation', es: 'Requisitos e instalación', en: 'Requirements and installation' },
      { slug: 'troubleshooting', es: 'Solución de problemas', en: 'Troubleshooting' },
      { slug: 'glossary', es: 'Glosario', en: 'Glossary' }
    ]
  }
]
