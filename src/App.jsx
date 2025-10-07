import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import BasicInfo from "./components/BasicInfo"
import Feature from "./components/Feature"
import Profile from "./components/Profile"
import { faDownload, faFolderOpen, faStar, faStarHalfAlt } from "@fortawesome/free-solid-svg-icons"
import ProjectCard from "./components/ProjectCard"
import Feedback from "./components/Feedback"
import dummy_pdf from '../public/dummy-pdf.pdf';

function App() {

  const handlePDF = () =>{
    window.open(dummy_pdf,"_blank");
    //trigger download
    const link = document.createElement("a");
    link.href = dummy_pdf;
    link.download = "Brochure.pfd";
    link.click();
  }

  return (
    <>
      <div className="w-4xl mx-auto relative pt-10">
        <div className="w-1/2 mx-auto relative">
          <Profile />
          <div className="absolute top-0 left-0 -translate-x-1/3">
            <Feature style={"text-orange-500"} skill={"HTML"} />
          </div>
          <div className="absolute top-0 right-0 translate-x-1/3">
            <Feature style={"text-blue-500"} skill={"CSS"} />
          </div>
          <div className="absolute top-16 left-0">
            <Feature style={"text-cyan-500"} skill={"React"} />
          </div>
          <div className="absolute top-16 right-0">
            <Feature style={"text-red-500"} skill={"Java"} />
          </div>
          <div className="absolute top-32 left-5">
            <Feature style={"text-yellow-500"} skill={"Javascript"} />
          </div>
          <div className="absolute top-32 right-5">
            <Feature style={"text-green-500"} skill={"Database"} />
          </div>
          <BasicInfo />
          <div className="mt-2 flex gap-10">
            <button className="p-2 w-[180px] bg-gradient-to-bl from-blue-200 to-blue-600 text-white font-medium text-md rounded-md cursor-pointer hover:scale-105 duration-500">Services <FontAwesomeIcon icon={faFolderOpen} /> </button>
            <button className="p-2 w-[180px] bg-gradient-to-bl from-blue-200 to-blue-600 text-white font-medium text-md rounded-md cursor-pointer hover:scale-105 duration-500" onClick={handlePDF}>Brochure <FontAwesomeIcon icon={faDownload} /> </button>
          </div>
        </div>
      </div>
      
        <div className="w-3xl mx-auto py-12 grid grid-cols-2 gap-x-10 gap-y-5">
            <ProjectCard data={{title: "Frontend Projects", path:'frontend_projetcs', count:'03'}} />
            <ProjectCard data={{title: "Backend Projects", path:'backend_projetcs', count:'02'}}/>
            <ProjectCard data={{title: "UI Designs", path:'ui_projetcs', count:'10'}}/>
            <ProjectCard data={{title: "Gaming Projects", path:'gaming_projetcs', count:'05'}}/>
        </div>
        <div className="py-12">
          <div className="text-center">
            <h1 className="text-2xl  font-medium">Feedbacks</h1>
            <FontAwesomeIcon className="text-yellow-400 text-lg mt-2" icon={faStar}></FontAwesomeIcon>
            <FontAwesomeIcon className="text-yellow-400 text-lg mt-2" icon={faStar}></FontAwesomeIcon>
            <FontAwesomeIcon className="text-yellow-400 text-lg mt-2" icon={faStarHalfAlt}></FontAwesomeIcon>
          </div>
            <Feedback/>
        </div>
    </>
  )
}

export default App
