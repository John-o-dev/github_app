import { UserProps } from "@/types/user";
import Link from "next/link";

const User = ({
    avatar_url,
    login,
    location,
    html_url,
    followers,
    following,
    public_repos
    }: UserProps) => {
    return (
        <div>
            <img src={avatar_url} alt={login} />
            <h2>{login}</h2>
            <span>GitHub: {html_url}</span>
            {/* if location */}
            {location && (
                <span>Location: {location}</span>
            )}
            <div>
                <p>Seguidores: {followers}</p>
                <p>Seguindo: {following}</p>
                <p>Repositórios: {public_repos}</p>
            </div>
            <Link href={"/"}>Ver melhores projetos</Link>
        </div>
    );
};

export default User;