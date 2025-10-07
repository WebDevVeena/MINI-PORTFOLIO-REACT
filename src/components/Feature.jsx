import { faCss3, faHtml5, faJava, faJs, faNodeJs, faReact } from "@fortawesome/free-brands-svg-icons";
import { faDatabase } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Feature = ({style,skill}) => {
    let icon;
    switch(skill.toLowerCase()) {
        case "html":
            icon = faHtml5;
        break;
         case "css":
            icon = faCss3;
        break;
         case "javascript":
            icon = faJs;
        break;
         case "react":
            icon = faReact;
        break;
        case "database":
            icon = faDatabase;
        break;
        case "java":
            icon = faJava;
        break;
        default:
            icon = null;
            break;
    }
    return (
        <div className="px-5 py-2 text-center bg-white shadow-blue-100 shadow-lg">
            <p>
                {icon && <FontAwesomeIcon icon={icon} className={`mr-2 ${style}`} />}
                {skill}
            </p>
        </div>
    )
}

export default Feature;