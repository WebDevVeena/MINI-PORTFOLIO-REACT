import { faExternalLink, faExternalLinkSquare } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router";

const ProjectCard = ({data}) => {
    return (
        <div className="w-full min-h-[100px] p-5 rounded-md bg-[#141414da] flex justify-between items-center">
            <div>
                <p className="text-white text-lg font-medium">{data.title}</p>
                <Link to={`/projects/${data.path}/${data.count}`} className="inline-block mt-2 px-5 py-1 bg-gradient-to-bl from-blue-200 to-blue-600 text-white font-medium text-md rounded-md cursor-pointer hover:scale-105 duration-500">Click <FontAwesomeIcon icon={faExternalLink} /></Link>

            </div>
            <div>
                <h1 className="text-white text-4xl font-semibold">{data.count}</h1>
            </div>
        </div>
    )
}

export default ProjectCard;