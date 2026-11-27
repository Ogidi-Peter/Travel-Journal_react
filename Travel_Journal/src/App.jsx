import Header from "./components/Header"
import Entry from "./components/Entry"
import travelData from "./data"


export default function App() {
  const entryElement = travelData.map((entry) => {
    return <Entry
      key={entry.id}
      {...entry}
    />
  })
  return (
    <>
      <Header />
      {entryElement}

    </>
  )

}