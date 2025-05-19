import { UserProps } from "@/types/user";

import Search from "../components/Search";
import User from "../components/User";

import { useState } from "react";

export default function Home() {

  const [user, setUser] = useState<UserProps | null>(null);

  const loadUser = async (userName: string) => {
    const res = await fetch(`https://api.github.com/users/${userName}`);
    const data = await res.json();
    
    // recebo somente os dados que preciso
    const { avatar_url, login, location, html_url, followers, following, public_repos } = data;

    // "normalizo" os dados para o formato que o componente User espera
    const userData: UserProps = {
      avatar_url,
      login,
      location,
      html_url,
      followers,
      following,
      public_repos
    };
    setUser(userData);
  }

  return (
    <div>
      <h1>GitHub Page!</h1>
      <Search loadUser={loadUser} />
      {user && <User {...user} />}
    </div>
  );
}
