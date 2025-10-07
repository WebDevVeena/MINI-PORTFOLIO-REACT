import { faQuoteLeft, faQuoteRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";

export const data = [
    {
        feedback: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Hic suscipit atque omnis, minima quam velit ex et, fugiat libero inventore nulla id asperiores delectus qui?",
        user_name: "User1"
    },
    {
        feedback: "Hic suscipit atque omnis, minima quam velit ex et, fugiat libero inventore nulla id asperiores delectus qui? orem, ipsum dolor sit amet.",
        user_name: "User2"
    },
    {
        feedback: "Fugiat libero inventore nulla id asperiores delectus qui? orem, ipsum dolor sit amet.Hic suscipit atque omnis, minima quam velit ex etc. dolor lorem ispusm",
        user_name: "User3"
    }
]

const Feedback = () => {
    const [index, setIndex] = useState(0);
    const [fade, setFade] = useState(true);

    useEffect(() => {
        const interval = setInterval(() => {
            setFade(false);
            setTimeout(() => {
                setIndex(prev => (prev + 1) % data.length);
                setFade(true);
            }, 500)
        }, 4000);

        return () => clearInterval(interval);
    });

    const { feedback, user_name } = data[index];

    return (
        <div className="w-2/3 mx-auto py-10 text-center">
            <p className={`text-lg italic text-gray-700 px-10 transition-opacity duration-500
                ${fade ? "opacity-100" : "opacity-0"}
                `}>
                <FontAwesomeIcon icon={faQuoteLeft} className="pr-2 text-blue-400" />
                {feedback}
                <FontAwesomeIcon icon={faQuoteRight} className="pl-2 text-blue-400" />
            </p>
            <p className={`mt-5 text-blue-500 font-medium px-10 transition-opacity duration-500
                ${fade ? "opacity-100" : "opacity-0"}`}>
                - {user_name}
            </p>
        </div>
    )
}

export default Feedback;