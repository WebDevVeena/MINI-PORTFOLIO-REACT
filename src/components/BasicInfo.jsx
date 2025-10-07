import { faExternalLinkAlt } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router";
// import { Link } from "react-router";

const BasicInfo = () => {
    return (
        <div className="pt-16 pb-5 text-center">
            <Link to="/about-me" className="hover:border-b-2 border-dotted border-blue-500 text-gray-900 font-medium">Amit Kuwar <FontAwesomeIcon className="text-blue-400 pl-1" icon={faExternalLinkAlt} /></Link>
            <p className="text-gray-700 font-medium uppercase pt-1">Web Developer</p>
        </div>
    ) 
}

export default BasicInfo;