import { Link } from "react-router";

const Folder = ({ folderName, amountOfPrompts, lastModified }) => {
    return (
        <Link to={`/folder/${encodeURIComponent(folderName)}`} className="folder">
            <div>{folderName}</div>
            <div>{amountOfPrompts}</div>
            <div>{lastModified}</div>
        </Link>
    );
};

export default Folder;