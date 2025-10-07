import { faHome } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link, useParams } from "react-router";

const ProjectDetailCard = () => {
    const params = useParams();

    const count = parseInt(params.count) || 0;

    const elements = Array.from({ length: count }, (_, index) => (
        <Link key={index}
            to={`/projects/${index + 1}`}
            className="text-2xl p-5 flex justify-center items-center shadow"
        >
            Project - {index + 1}

        </Link>
    ));

    return (
        <>
            <div className="grid grid-cols-3 gap-5 w-4xl mx-auto pt-10">
                {elements}
            </div>
            <div className="text-center mt-5">
                <Link to='/' className="inline-block mt-5 px-5 py-1 bg-gradient-to-bl from-blue-200 to-blue-600 text-white font-medium text-md rounded-md cursor-pointer hover:scale-105 duration-500">Home <FontAwesomeIcon icon={faHome} /></Link>
            </div>
        </>
    )
}

export default ProjectDetailCard;