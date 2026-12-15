import { useState, useEffect } from "react";
import oauthConfig from "../Controller/oauthConfig";
import { Link } from "react-router-dom";

function BoardConfig() {
    let Token = localStorage.getItem("access_token");
    const [Slug, setSlug] = useState("");
    const [LoginTXT, setLoginTXT] = useState("Login with Start.gg");

    useEffect(() => {
        if (Token != null) {
            setLoginTXT("Refresh Start.GG Login");
        }
    }, [Token]);

    const submit = (DesiredState) => {
        
        //const url = "https://www.start.gg/tournament/api-testing-3/event/dev-testing/brackets/1534774/2307767";
        const match = Slug.match(/tournament\/.*?\/event\/.*?(?=\/|$)/);

        if (match) {
            console.log(match[0]); // Output: "tournament/api-testing-3/event/dev-testing"
        } else {
            console.log("No match found.");
        }
        
        console.log(Slug)
        localStorage.setItem('MBslug', match);
        localStorage.setItem('status_to_display', DesiredState);
    }

    const login = () => {
        localStorage.setItem('LoginContext', "MB");
        const authUrl = `https://start.gg/oauth/authorize?response_type=code&client_id=175&scope=user.identity%20user.email&redirect_uri=${encodeURIComponent(oauthConfig.redirect_uri)}`;
        window.location.href = authUrl;
    };

    return (
        <>
            <div className="ladderboard-config">
                <button className="ladderboard-login" type="button" onClick={login}>
                    {LoginTXT}
                </button>
                <form className="ladderboard-form" onSubmit={(event) => event.preventDefault()}>
                    <label className="ladderboard-field">
                        <span>Enter Event Slug</span>
                        <input
                            type="text"
                            value={Slug}
                            placeholder="tournament/my-event/event/my-bracket"
                            onChange={(e) => setSlug(e.target.value)}
                            required
                        />
                    </label>
                    <div className="ladderboard-actions">
                        <Link to="/MatchBoard">
                            <button type="button" onClick={() => { submit(6); }}>
                                Called Matches
                            </button>
                        </Link>
                        <Link to="/MatchBoard">
                            <button type="button" onClick={() => { submit(1); }}>
                                Uncalled Matches
                            </button>
                        </Link>
                        <Link to="/MatchBoard">
                            <button type="button" onClick={() => { submit(2); }}>
                                Matches in Progress
                            </button>
                        </Link>
                        <Link to="/MatchBoard">
                            <button type="button" onClick={() => { submit(3); }}>
                                Completed Matches
                            </button>
                        </Link>
                        <Link to="/MatchBoard">
                            <button type="button" onClick={() => { submit(6); }}>
                                Ladder Matchmaking
                            </button>
                        </Link>
                    </div>
                </form>
            </div>
        </>
    )
}

export default BoardConfig;