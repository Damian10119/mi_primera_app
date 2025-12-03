import Card from "./components/Card"
import './App.css'
import Counter from "./components/Counter"

function App(){

  const news=[{
    id:1,
    title: "Barcelona gano 3-1 ante el Atletico de Madrid en una remontada espectacular",
    subtitle:"Los blaugranas ganaron tras la dura dura derrota ante el Chelsea la anterior semana ",
    color: "yellow"
  },
  {
    id:2,
    title: "Nueva app se vuelve viral",
    subtitle:"Una aplicación para crear caricaturas a partir de fotos alcanzó un millón de descargas en solo 24 horas.",
    color: "purple"
  },
  {
    id:3,
    title: "Científicos descubren nuevo exoplaneta",
    subtitle:"Astrónomos confirmaron la existencia de un planeta similar a la Tierra a 120 años luz de distancia.",
    color: "blue"
  }
]
  
  return (
    <>
      <div>
        <Counter/>
      </div>
      <div>
        {news.map((post)=>(
          <Card
            key={post.id}
            title={post.title}
            subtitle={post.subtitle}
            color={post.color}
          />
      ))
      }
      </div>
    </>
  )

  // return (
  //   <>
  //   <Card title="Hola mundo N1" subtitle={"uno"} color="black"/>
  //   <Card title="Hola mundo N2" subtitle={"dos"} color="red"/>
  //   <Card title="Hola mundo N2" subtitle={"tres"} color="blue"/>
  //   </>
  // )
  
}

export default App