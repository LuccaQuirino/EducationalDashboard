"use client"

import { useState } from "react"
import { Presentation, BookOpen, HelpCircle, Activity, Lock, X, Eye, EyeOff } from "lucide-react"
import { Slides, type SlideData } from "@/components/slides"
import { EquipmentGuide, type EquipmentItem } from "@/components/equipment-guide"
import { Quiz, type QuestionData } from "@/components/quiz"

type Tab = "slides" | "equipment" | "quiz"

const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: "slides", label: "Presentacion", icon: Presentation },
  { id: "equipment", label: "Equipamiento", icon: BookOpen },
  { id: "quiz", label: "Cuestionario", icon: HelpCircle },
]

const initialSlides: SlideData[] = [
  {
    id: 1,
    title: "Diabetes: Uso Correcto de Glucometros y Tiras Reactivas",
    subtitle: "En el Mostrador de la Farmacia",
    content: [],
    authors: "Lucca Quirino y Luciana Azcona",
    isTitle: true,
  },
  {
    id: 2,
    title: "El Rol del Auxiliar de Farmacia",
    subtitle: "Somos un filtro sanitario, no cajeros",
    content: [
      "Primera linea de atencion al paciente diabetico",
      "Detectamos errores de tecnica que afectan resultados",
      "Orientamos sobre el uso correcto de dispositivos",
      "Identificamos situaciones que requieren derivacion medica",
      "Generamos confianza y adherencia al tratamiento",
    ],
  },
  {
    id: 3,
    title: "Pasos Previos a la Medicion",
    subtitle: "Preparacion correcta para resultados confiables",
    content: [
      "Lavado de manos con agua y jabon (no alcohol)",
      "El alcohol altera la lectura de glucosa en sangre",
      "Verificar fecha de vencimiento de tiras reactivas",
      "Confirmar compatibilidad marca-glucometro",
      "Revisar calibracion del equipo si es necesario",
    ],
  },
  {
    id: 4,
    title: "La Tecnica Correcta de Medicion",
    subtitle: "Paso a paso para una lectura precisa",
    content: [
      "Pinchazo en el lateral del dedo (menos doloroso)",
      "Obtener gota suficiente sin exprimir el dedo",
      "Capilaridad de la tira: la sangre sube sola",
      "No tocar la zona reactiva con los dedos",
      "Cerrar el frasco de tiras inmediatamente",
    ],
  },
  {
    id: 5,
    title: "Limites y Banderas Rojas",
    subtitle: "Cuando derivar al medico",
    content: [
      "Valores normales en ayunas: 70-100 mg/dL",
      "Hipoglucemia (<70 mg/dL): sintomas, dar azucar rapida",
      "Hiperglucemia (>180 mg/dL): evaluar sintomas",
      "Valores extremos: derivacion inmediata",
      "Sintomas persistentes sin explicacion: derivar",
    ],
  },
]

const initialEquipment: EquipmentItem[] = [
  {
    id: "glucometer",
    name: "El Glucometro",
    shortDescription: "Dispositivo electronico que mide la glucosa en sangre",
    function:
      "Es el cerebro del sistema. Lee la reaccion quimica que ocurre en la tira reactiva al contacto con la sangre y la convierte en un valor numerico de glucosa en mg/dL.",
    storage: [
      "Mantener a temperatura ambiente (10-40C)",
      "Evitar exposicion directa al sol",
      "Guardar en su estuche protector",
      "Limpiar periodicamente con pano humedo",
      "No sumergir en agua ni liquidos",
    ],
    commonErrors: [
      "Usar tiras de otra marca sin verificar compatibilidad",
      "No calibrar cuando se cambia de lote de tiras",
      "Medir con el equipo muy frio o muy caliente",
      "Ignorar mensajes de error del dispositivo",
    ],
    suggestions: [
      "Verificar que el paciente use tiras compatibles",
      "Ensenar a interpretar codigos de error comunes",
      "Recomendar revisar la calibracion mensualmente",
      "Sugerir tener pilas de repuesto",
    ],
  },
  {
    id: "strips",
    name: "Las Tiras Reactivas",
    shortDescription: "Tiras desechables con enzimas que reaccionan con la glucosa",
    function:
      "Contienen enzimas (glucosa oxidasa o glucosa deshidrogenasa) que reaccionan especificamente con la glucosa de la sangre, generando una senal electrica proporcional a la concentracion.",
    storage: [
      "Mantener en el envase original cerrado",
      "Respetar fecha de vencimiento estrictamente",
      "Una vez abierto, usar antes de 3-6 meses",
      "No exponer a humedad ni temperaturas extremas",
      "No tocar la zona reactiva con los dedos",
    ],
    commonErrors: [
      "Dejar el frasco abierto despues de sacar una tira",
      "Usar tiras vencidas (lectura erronea)",
      "Guardar en el bano (ambiente humedo)",
      "Transferir tiras a otros envases",
    ],
    suggestions: [
      "Anotar la fecha de apertura en el frasco",
      "Explicar por que la humedad dana las tiras",
      "Recomendar comprar cantidad mensual adecuada",
      "Verificar siempre la fecha de vencimiento al vender",
    ],
  },
  {
    id: "lancing",
    name: "El Puncionador (Lancetero)",
    shortDescription: "Dispositivo que dispara la lanceta de forma controlada",
    function:
      "Permite realizar el pinchazo de forma controlada, regulando la profundidad de penetracion. Minimiza el dolor y estandariza la obtencion de la gota de sangre.",
    storage: [
      "Limpiar la punta con alcohol entre usos",
      "Guardar con la tapa protectora puesta",
      "Revisar que el mecanismo funcione correctamente",
      "No compartir entre personas (riesgo de infeccion)",
    ],
    commonErrors: [
      "Usar la misma lanceta muchas veces (se desafila)",
      "No ajustar la profundidad segun el tipo de piel",
      "Pinchar en la yema central (mas doloroso)",
      "Compartir el dispositivo entre familiares",
    ],
    suggestions: [
      "Ensenar a ajustar la profundidad (1-5 generalmente)",
      "Recomendar cambiar la lanceta en cada medicion",
      "Explicar la tecnica del pinchazo lateral",
      "Enfatizar que es de uso personal",
    ],
  },
  {
    id: "lancets",
    name: "Las Lancetas",
    shortDescription: "Agujas esteriles desechables para el pinchazo",
    function:
      "Son agujas muy finas y esteriles disenadas para perforar la piel con minimo dolor. El diametro (gauge) determina el grosor: mayor numero = aguja mas fina.",
    storage: [
      "Mantener en su empaque individual hasta el uso",
      "Descartar en contenedor de cortopunzantes",
      "No reutilizar (perdida de filo y esterilidad)",
      "Verificar que el calibre sea el adecuado",
    ],
    commonErrors: [
      "Reutilizar lancetas varias veces",
      "Descartar en la basura comun",
      "Usar calibre inadecuado para el tipo de piel",
      "No verificar compatibilidad con el puncionador",
    ],
    suggestions: [
      "Recomendar lancetas 28-30G para piel normal",
      "Ofrecer lancetas 33G para pieles sensibles",
      "Explicar la importancia del descarte seguro",
      "Calcular cantidad mensual segun frecuencia de medicion",
    ],
  },
]

const initialQuestions: QuestionData[] = [
  {
    id: 1,
    question: "Por que se recomienda NO usar alcohol para limpiar el dedo antes de la medicion?",
    options: [
      "Porque reseca la piel",
      "Porque puede alterar la lectura de glucosa",
      "Porque es mas caro",
      "Porque tarda mas en secarse",
    ],
    correctAnswer: 1,
    explanation:
      "El alcohol puede interferir con la reaccion enzimatica de la tira reactiva, generando lecturas falsamente alteradas. Se recomienda lavado con agua y jabon.",
  },
  {
    id: 2,
    question: "Cual es el rango de glucosa en ayunas considerado normal?",
    options: ["50-80 mg/dL", "70-100 mg/dL", "100-140 mg/dL", "80-120 mg/dL"],
    correctAnswer: 1,
    explanation:
      "El rango normal de glucosa en ayunas es de 70-100 mg/dL. Valores por debajo indican hipoglucemia y por encima pueden indicar prediabetes o diabetes.",
  },
  {
    id: 3,
    question: "En que parte del dedo se recomienda realizar el pinchazo?",
    options: [
      "En la yema central",
      "En el lateral del dedo",
      "Cerca de la una",
      "En cualquier parte",
    ],
    correctAnswer: 1,
    explanation:
      "El pinchazo en el lateral del dedo es menos doloroso porque hay menos terminaciones nerviosas, y permite obtener una gota de sangre adecuada.",
  },
  {
    id: 4,
    question: "Que sucede si las tiras reactivas se exponen a la humedad?",
    options: [
      "No pasa nada",
      "Se vuelven mas precisas",
      "Se danan y dan lecturas erroneas",
      "Solo cambian de color",
    ],
    correctAnswer: 2,
    explanation:
      "La humedad dana las enzimas de la zona reactiva, produciendo lecturas inexactas. Por eso es fundamental cerrar el frasco inmediatamente y no guardarlas en el bano.",
  },
  {
    id: 5,
    question: "Por que no se debe compartir el puncionador (lancetero) entre personas?",
    options: [
      "Porque se desafila mas rapido",
      "Porque puede transmitir infecciones",
      "Porque pierde la calibracion",
      "Porque es incomodo",
    ],
    correctAnswer: 1,
    explanation:
      "Aunque se cambie la lanceta, pueden quedar restos de sangre en el mecanismo del dispositivo, existiendo riesgo de transmision de enfermedades como hepatitis B, C o VIH.",
  },
  {
    id: 6,
    question: "Que debe hacer el auxiliar si un paciente presenta una glucemia de 55 mg/dL con sintomas?",
    options: [
      "Enviar al paciente a casa",
      "Dar azucar rapida y monitorear",
      "Vender mas tiras reactivas",
      "Ignorar el resultado",
    ],
    correctAnswer: 1,
    explanation:
      "Una glucemia menor a 70 mg/dL es hipoglucemia. Se debe dar azucar de absorcion rapida (jugo, caramelos), esperar 15 minutos, volver a medir, y derivar si persiste.",
  },
  {
    id: 7,
    question: "Por que se debe cerrar el frasco de tiras inmediatamente despues de sacar una?",
    options: [
      "Para que no se caigan",
      "Para protegerlas de la luz y humedad",
      "Por estetica",
      "No es necesario cerrarlo",
    ],
    correctAnswer: 1,
    explanation:
      "Las tiras reactivas son sensibles a la humedad ambiental y la luz. Exponerlas puede degradar las enzimas y afectar la precision de las mediciones.",
  },
]

const ADMIN_PASSWORD = "admin123"

export default function Page() {
  const [activeTab, setActiveTab] = useState<Tab>("slides")
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAdmin, setIsAdmin] = useState(false)
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [password, setPassword] = useState("")
  const [passwordError, setPasswordError] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  // Editable content states
  const [slidesData, setSlidesData] = useState<SlideData[]>(initialSlides)
  const [equipmentData, setEquipmentData] = useState<EquipmentItem[]>(initialEquipment)
  const [questionsData, setQuestionsData] = useState<QuestionData[]>(initialQuestions)

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setIsAdmin(true)
      setShowLoginModal(false)
      setPassword("")
      setPasswordError(false)
    } else {
      setPasswordError(true)
    }
  }

  const handleLogout = () => {
    setIsAdmin(false)
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-card/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
              <Activity className="h-5 w-5 text-primary-foreground" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-sm font-semibold text-foreground">Diabetes</h1>
              <p className="text-xs text-muted-foreground">Glucometros y Tiras Reactivas</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden sm:flex">
            <div className="flex gap-1 rounded-lg bg-secondary p-1">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-all ${
                      activeTab === tab.id
                        ? "bg-card text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </nav>

          {/* Admin Button */}
          <div className="flex items-center gap-2">
            {isAdmin ? (
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-lg bg-accent px-3 py-2 text-xs font-medium text-accent-foreground transition-colors hover:bg-accent/80"
              >
                <Lock className="h-4 w-4" />
                <span className="hidden sm:inline">Modo Admin</span>
              </button>
            ) : (
              <button
                onClick={() => setShowLoginModal(true)}
                className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <Lock className="h-4 w-4" />
                <span className="hidden sm:inline">Admin</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className="flex border-t border-border sm:hidden">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-1 flex-col items-center gap-1 py-3 text-xs font-medium transition-colors ${
                  activeTab === tab.id
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground"
                }`}
              >
                <Icon className="h-5 w-5" />
                {tab.label}
              </button>
            )
          })}
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex flex-1 flex-col">
        {activeTab === "slides" && (
          <Slides
            currentSlide={currentSlide}
            setCurrentSlide={setCurrentSlide}
            isAdmin={isAdmin}
            slidesData={slidesData}
            setSlidesData={setSlidesData}
          />
        )}
        {activeTab === "equipment" && (
          <EquipmentGuide
            isAdmin={isAdmin}
            equipmentData={equipmentData}
            setEquipmentData={setEquipmentData}
          />
        )}
        {activeTab === "quiz" && (
          <Quiz
            isAdmin={isAdmin}
            questionsData={questionsData}
            setQuestionsData={setQuestionsData}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 px-4 py-3 text-center text-xs text-muted-foreground">
        Dashboard Educativo para Auxiliares de Farmacia
      </footer>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-4">
          <div className="relative w-full max-w-sm rounded-2xl bg-card p-6 shadow-2xl">
            <button
              onClick={() => {
                setShowLoginModal(false)
                setPassword("")
                setPasswordError(false)
              }}
              className="absolute right-4 top-4 rounded-lg p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <Lock className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Modo Administrador</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Ingresa la contrasena para editar contenido
              </p>
            </div>

            <div className="space-y-4">
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    setPasswordError(false)
                  }}
                  onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                  placeholder="Contrasena"
                  className={`w-full rounded-lg border bg-background px-4 py-3 pr-10 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 ${
                    passwordError
                      ? "border-destructive focus:ring-destructive"
                      : "border-border focus:ring-primary"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {passwordError && (
                <p className="text-sm text-destructive">Contrasena incorrecta</p>
              )}
              <button
                onClick={handleLogin}
                className="w-full rounded-lg bg-primary py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Ingresar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
