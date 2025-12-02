import { useTheme } from '../context/ThemeContext'

function Home() {
  const {darkMode} = useTheme();
  return (
    <div className={`min-h-screen p-4 ${darkMode ? "bg-black text-white" : "bg-gray-100 text-black"}`}>
      home
    </div>
  )
}

export default Home
