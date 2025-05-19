type SearchProps = {
    loadUser: (userName: string) => Promise<void>;
}

// import { useState } from "react";

const Search = ({ loadUser }: SearchProps) => {
    // const [userName, setUserName] = useState("");

    return (
        <div>
            <div>
                <h2>Github de Johnny Developer!</h2>
                <button onClick={() => loadUser("John-o-dev")}>
                    Buscar
                </button>
            </div>
        </div>
    )
}

export default Search
